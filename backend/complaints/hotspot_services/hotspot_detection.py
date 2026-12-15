
"""
AI-Powered Community Hotspot Detection Service.

This module analyses existing community complaints to identify:
1. Geographical clusters using DBSCAN and GPS coordinates.
2. Repeated location descriptions.
3. Complaint categories and status distributions.
4. Areas with recurring unresolved complaints.

Important:
- Complaints without GPS coordinates are excluded from geographical clustering.
- Repeated text descriptions are not treated as confirmed GPS locations.
- Severity is a transparent rule-based indicator, not a prediction of danger.
"""

from collections import Counter, defaultdict
# Mathematical functions used to calculate geographical distances.
from math import radians, sin, cos, asin, sqrt

from sklearn.cluster import DBSCAN

from complaints.models import Complaint


# ---------------------------------------------------------
# CONFIGURATION
# ---------------------------------------------------------

# Minimum number of complaints needed to form a GPS cluster.
MIN_CLUSTER_SIZE = 3

# Maximum approximate distance between neighbouring complaints.
# This is a clustering radius, not a guarantee that every point
# in a cluster is within this distance of every other point.
CLUSTER_RADIUS_KM = 0.5

# Approximate mean radius of the Earth in kilometres.
EARTH_RADIUS_KM = 6371.0088

# Maximum distance for nearby unresolved complaint discovery.
NEARBY_RADIUS_KM = 5.0

def calculate_distance_km(lat1, lon1, lat2, lon2):
    """
    Calculate the geographical distance between two GPS coordinates
    using the Haversine formula.

    Returns the distance in kilometres.
    """

    # Convert latitude and longitude values from degrees to radians.
    lat1, lon1, lat2, lon2 = map(
        radians,
        [float(lat1), float(lon1), float(lat2), float(lon2)]
    )

    # Calculate the differences between the coordinates.
    latitude_difference = lat2 - lat1
    longitude_difference = lon2 - lon1

    # Apply the Haversine formula.
    haversine_value = (
        sin(latitude_difference / 2) ** 2
        + cos(lat1)
        * cos(lat2)
        * sin(longitude_difference / 2) ** 2
    )

    # Keep the value within the mathematically valid range.
    haversine_value = max(0.0, min(1.0, haversine_value))

    # Calculate the distance along the Earth's surface.
    angular_distance = 2 * asin(sqrt(haversine_value))

    # Convert the angular distance into kilometres.
    return EARTH_RADIUS_KM * angular_distance

# Statuses that indicate a complaint is not yet fully resolved.
UNRESOLVED_STATUSES = [
    Complaint.Status.SUBMITTED,
    Complaint.Status.UNDER_REVIEW,
    Complaint.Status.ASSIGNED,
    Complaint.Status.IN_PROGRESS,
    Complaint.Status.REOPENED,
]

# Only these statuses count as successfully resolved complaints.
RESOLVED_STATUSES = [
    Complaint.Status.RESOLVED,
    Complaint.Status.CLOSED,
]

# ---------------------------------------------------------
# HELPER FUNCTIONS
# ---------------------------------------------------------

def get_severity_level(total, unresolved):
    """
    Assign a transparent severity label using complaint volume
    and the number of unresolved complaints.

    These thresholds are initial business rules and can be
    calibrated as more real complaint data becomes available.
    """

    if total >= 10 and unresolved >= 5:
        return "HIGH"

    if total >= 5 and unresolved >= 2:
        return "MEDIUM"

    return "LOW"


def get_category_distribution(complaints):
    """
    Count how many complaints belong to each category.
    """

    category_counts = Counter(
        complaint.category for complaint in complaints
    )

    return dict(category_counts)


def get_status_distribution(complaints):
    """
    Count how many complaints belong to each status.
    """

    status_counts = Counter(
        complaint.status for complaint in complaints
    )

    return dict(status_counts)


# ---------------------------------------------------------
# GEOGRAPHICAL HOTSPOT DETECTION
# ---------------------------------------------------------

def detect_geographical_hotspots(complaints=None):
    """
    Use DBSCAN with the haversine distance metric to identify
    geographical complaint clusters.

    Only complaints with valid GPS coordinates are included.
    """

    if complaints is None:
        complaints = Complaint.objects.all()

    # Exclude complaints without coordinates.
    gps_complaints = [
        complaint
        for complaint in complaints
        if complaint.latitude is not None
        and complaint.longitude is not None
        and -90 <= float(complaint.latitude) <= 90
        and -180 <= float(complaint.longitude) <= 180
    ]

    # Prepare individual GPS reports for map display.
    # These reports are separate from DBSCAN hotspot clusters.
    gps_reports = [
        {
            "complaint_id": complaint.id,
            "title": complaint.title,
            "category": complaint.category,
            "status": complaint.status,
            "location": complaint.location,
            "latitude": float(complaint.latitude),
            "longitude": float(complaint.longitude),
        }
        for complaint in gps_complaints
    ]

    # Not enough GPS records to form a cluster.
    if len(gps_complaints) < MIN_CLUSTER_SIZE:
        return {
            "hotspots": [],
            "gps_complaints_count": len(gps_complaints),
            "gps_reports": gps_reports,
            "message": (
                "Not enough GPS-enabled complaints to identify "
                "geographical hotspots yet."
            ),
        }

    # Convert coordinates to radians because DBSCAN's
    # haversine metric expects latitude and longitude in radians.
    coordinates = [
        [
            radians(float(complaint.latitude)),
            radians(float(complaint.longitude)),
        ]
        for complaint in gps_complaints
    ]

    # Convert the clustering radius from kilometres to radians.
    epsilon = CLUSTER_RADIUS_KM / EARTH_RADIUS_KM

    # Perform geographical clustering.
    clustering = DBSCAN(
        eps=epsilon,
        min_samples=MIN_CLUSTER_SIZE,
        metric="haversine",
        algorithm="ball_tree",
    )

    labels = clustering.fit_predict(coordinates)

    # Group complaints by their assigned cluster.
    clusters = defaultdict(list)

    for complaint, label in zip(gps_complaints, labels):
        # DBSCAN label -1 represents noise, not a hotspot.
        if label != -1:
            clusters[int(label)].append(complaint)

    hotspots = []

    for cluster_id, cluster_complaints in clusters.items():

        total = len(cluster_complaints)

        unresolved = sum(
            complaint.status in UNRESOLVED_STATUSES
            for complaint in cluster_complaints
        )

        # Calculate the average coordinates for a representative
        # centre point. This is not necessarily a road address.
        center_latitude = sum(
            float(c.latitude) for c in cluster_complaints
        ) / total

        center_longitude = sum(
            float(c.longitude) for c in cluster_complaints
        ) / total

        # Identify the most frequently reported category.
        categories = get_category_distribution(cluster_complaints)

        hotspots.append({
            "cluster_id": cluster_id,
            "latitude": round(center_latitude, 6),
            "longitude": round(center_longitude, 6),
            "total_complaints": total,
            "unresolved_complaints": unresolved,
            # Count only complaints explicitly marked RESOLVED or CLOSED.
            "resolved_or_closed_complaints": sum(
                complaint.status in RESOLVED_STATUSES
                for complaint in cluster_complaints
            ),
            "severity": get_severity_level(total, unresolved),
            "categories": categories,
            "statuses": get_status_distribution(cluster_complaints),
            "complaint_ids": [
                complaint.id for complaint in cluster_complaints
            ],
            "locations": list({
                complaint.location for complaint in cluster_complaints
            }),
        })

    # Put the largest hotspots first.
    hotspots.sort(
        key=lambda hotspot: hotspot["total_complaints"],
        reverse=True,
    )

    return {
        "hotspots": hotspots,
        "gps_complaints_count": len(gps_complaints),
        "gps_reports": gps_reports,
        "message": (
            "Geographical hotspot analysis completed."
            if hotspots
            else "No geographical clusters were detected."
        ),
    }


# ---------------------------------------------------------
# RECURRING LOCATION ANALYSIS
# ---------------------------------------------------------

def detect_recurring_locations(complaints=None):
    """
    Identify repeated, non-empty location descriptions.

    This is text-based analysis. It does not claim that two
    different descriptions refer to the same geographical area.
    """

    if complaints is None:
        complaints = Complaint.objects.all()

    location_groups = defaultdict(list)

    for complaint in complaints:

        # Normalize case and surrounding whitespace.
        location_key = " ".join(
            (complaint.location or "").casefold().split()
        )

        if location_key:
            location_groups[location_key].append(complaint)

    recurring_locations = []

    for location_key, location_complaints in location_groups.items():

        # Only show descriptions appearing more than once.
        if len(location_complaints) < 2:
            continue

        total = len(location_complaints)

        unresolved = sum(
            complaint.status in UNRESOLVED_STATUSES
            for complaint in location_complaints
        )

        recurring_locations.append({
            # Display the original description, not the normalized key.
            "location": location_complaints[0].location,
            "total_complaints": total,
            "unresolved_complaints": unresolved,
            "resolved_or_closed_complaints": sum(
                complaint.status in RESOLVED_STATUSES
                for complaint in location_complaints
            ),
            "severity": get_severity_level(total, unresolved),
            "categories": get_category_distribution(location_complaints),
            "statuses": get_status_distribution(location_complaints),
            "complaint_ids": [
                complaint.id for complaint in location_complaints
            ],
            "analysis_type": "REPEATED_LOCATION_DESCRIPTION",
        })

    recurring_locations.sort(
        key=lambda item: item["total_complaints"],
        reverse=True,
    )

    return recurring_locations


# ---------------------------------------------------------
# COMMUNITY-WIDE SUMMARY
# ---------------------------------------------------------


def analyse_community_hotspots(complaints=None):
    """
    Run all hotspot analyses and return a combined summary.

    Administrators can pass all complaints.
    Field staff can pass a queryset restricted to their
    own active assignments.
    """

    # Use all complaints when no restricted queryset is supplied.
    if complaints is None:
        complaints = Complaint.objects.all()

    # Convert the queryset or iterable into a reusable list.
    complaints = list(
        complaints.order_by("-created_at")
        if hasattr(complaints, "order_by")
        else complaints
    )

    total = len(complaints)

    # Count only complaints with complete and geographically valid coordinates.
    gps_count = sum(
        complaint.latitude is not None
        and complaint.longitude is not None
        and -90 <= float(complaint.latitude) <= 90
        and -180 <= float(complaint.longitude) <= 180
        for complaint in complaints
    )

    unresolved = sum(
        complaint.status in UNRESOLVED_STATUSES
        for complaint in complaints
    )

    # Analyse geographical clusters using the supplied complaints.
    geographical_analysis = detect_geographical_hotspots(
        complaints
    )

    # Identify repeated location descriptions.
    recurring_locations = detect_recurring_locations(
        complaints
    )

    return {
        "summary": {
            "total_complaints": total,
            "unresolved_complaints": unresolved,
            "resolved_or_closed_complaints": sum(
                complaint.status in RESOLVED_STATUSES
                for complaint in complaints
            ),
            "gps_enabled_complaints": gps_count,
            "missing_gps_complaints": total - gps_count,
            "gps_coverage_percentage": (
                round((gps_count / total) * 100, 2)
                if total else 0
            ),
            "category_distribution": get_category_distribution(
                complaints
            ),
            "status_distribution": get_status_distribution(
                complaints
            ),
        },
        "geographical_analysis": geographical_analysis,
        "recurring_locations": recurring_locations,
    }


def find_nearby_unresolved_complaints(active_assignments):
    """
    Find unresolved, unassigned complaints within 5 km of a
    field staff member's active GPS-enabled assignments.

    Nearby complaints are returned as read-only information.
    They are not assigned to the field staff member.
    """

    # Collect GPS coordinates from the staff member's active assignments.
    reference_locations = []

    for assignment in active_assignments:
        complaint = assignment.complaint

        # Ignore assignments without complete or valid GPS coordinates.
        if (
            complaint.latitude is None
            or complaint.longitude is None
            or not (-90 <= float(complaint.latitude) <= 90)
            or not (-180 <= float(complaint.longitude) <= 180)
        ):
            continue

        reference_locations.append((
            float(complaint.latitude),
            float(complaint.longitude)
        ))

    # Stop if no active assignment provides a usable GPS location.
    if not reference_locations:
        return {
            'reference_locations_available': False,
            'search_radius_km': NEARBY_RADIUS_KM,
            'nearby_complaints': [],
            'message': (
                'Nearby analysis is unavailable because your active '
                'assignments do not contain GPS coordinates.'
            )
        }

    # Retrieve unresolved complaints that have no active assignment.
    nearby_queryset = Complaint.objects.filter(
        status__in=UNRESOLVED_STATUSES,
        latitude__isnull=False,
        longitude__isnull=False
    ).exclude(
        assignments__status='ACTIVE'
    ).distinct()

    # Exclude coordinates outside valid latitude and longitude ranges.
    nearby_queryset = [
        complaint
        for complaint in nearby_queryset
        if -90 <= float(complaint.latitude) <= 90
        and -180 <= float(complaint.longitude) <= 180
    ]

    nearby_complaints = []

    # Check the distance from each report to the staff member's
    # active assignment locations.
    for complaint in nearby_queryset:

        distances = [
            calculate_distance_km(
                reference_latitude,
                reference_longitude,
                complaint.latitude,
                complaint.longitude
            )
            for reference_latitude, reference_longitude
            in reference_locations
        ]

        # Use the nearest active assignment as the reference point.
        nearest_distance = min(distances)

        # Include only reports within the configured search radius.
        if nearest_distance <= NEARBY_RADIUS_KM:
            nearby_complaints.append({
                'title': complaint.title,
                'category': complaint.category,
                'location': complaint.location,
                'latitude': float(complaint.latitude),
                'longitude': float(complaint.longitude),
                'status': complaint.status,
                'created_at': complaint.created_at,
                'distance_km': round(nearest_distance, 2)
            })

    # Sort nearby reports by distance, closest first.
    nearby_complaints.sort(
        key=lambda complaint: complaint['distance_km']
    )

    return {
        'reference_locations_available': True,
        'search_radius_km': NEARBY_RADIUS_KM,
        'nearby_complaints': nearby_complaints,
        'message': (
            'Nearby unresolved complaints retrieved successfully.'
            if nearby_complaints
            else 'No unassigned unresolved complaints were found within 5 km.'
        )
    }
