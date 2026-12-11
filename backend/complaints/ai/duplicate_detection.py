
# Import regular expressions for cleaning complaint text.
import re
import math

# Import TF-IDF to convert complaint text into numerical features.
from sklearn.feature_extraction.text import TfidfVectorizer

# Import cosine similarity to compare complaint descriptions.
from sklearn.metrics.pairwise import cosine_similarity

# Import the Complaint database model.
from complaints.models import Complaint


# Minimum text similarity required to flag a possible duplicate.
TEXT_SIMILARITY_THRESHOLD = 0.55

# Maximum geographical distance for considering complaints nearby.
LOCATION_DISTANCE_KM = 0.5

# Only compare against complaints submitted within this period.
DUPLICATE_LOOKBACK_DAYS = 180


def clean_complaint_text(title, description):
    """
    Combine and clean a complaint title and description.
    """

    # Combine the title and description.
    text = f"{title} {description}"

    # Convert all text to lowercase.
    text = text.lower()

    # Remove punctuation and unnecessary characters.
    text = re.sub(r"[^a-z0-9\s]", " ", text)

    # Remove repeated spaces.
    text = re.sub(r"\s+", " ", text).strip()

    return text


def calculate_text_similarities(new_text, existing_texts):
    """
    Compare one new complaint against multiple existing complaints.

    The vectorizer is fitted once for better efficiency.
    """

    # Return zero scores when there is nothing to compare.
    if not new_text or not existing_texts:
        return [0.0] * len(existing_texts)

    # Combine the new complaint and existing complaint descriptions.
    all_texts = [new_text] + existing_texts

    # Create one TF-IDF vectorizer.
    vectorizer = TfidfVectorizer(stop_words="english")

    try:
        # Convert all complaint descriptions into numerical vectors.
        vectors = vectorizer.fit_transform(all_texts)

        # Compare the new complaint against every existing complaint.
        similarities = cosine_similarity(
            vectors[0:1],
            vectors[1:]
        )[0]

        # Return similarity scores rounded to four decimal places.
        return [
            round(float(score), 4)
            for score in similarities
        ]

    except ValueError:
        # Handle descriptions without usable vocabulary.
        return [0.0] * len(existing_texts)


def calculate_distance_km(lat1, lon1, lat2, lon2):
    """
    Calculate the approximate distance between two GPS coordinates
    using the Haversine formula.
    """

    # Convert coordinates from degrees to radians.
    lat1 = math.radians(float(lat1))
    lon1 = math.radians(float(lon1))
    lat2 = math.radians(float(lat2))
    lon2 = math.radians(float(lon2))

    # Calculate differences between the coordinates.
    latitude_difference = lat2 - lat1
    longitude_difference = lon2 - lon1

    # Apply the Haversine formula.
    a = (
        math.sin(latitude_difference / 2) ** 2
        + math.cos(lat1)
        * math.cos(lat2)
        * math.sin(longitude_difference / 2) ** 2
    )

    # Protect against minor floating-point rounding errors.
    a = min(1.0, max(0.0, a))

    # Calculate the central angle.
    central_angle = 2 * math.atan2(
        math.sqrt(a),
        math.sqrt(1 - a)
    )

    # Earth's approximate radius in kilometres.
    earth_radius_km = 6371.0

    return earth_radius_km * central_angle


def detect_duplicate_complaints(
    title,
    description,
    category,
    latitude=None,
    longitude=None,
    exclude_complaint_id=None
):
    """
    Find existing complaints that may describe the same problem.

    This service only identifies possible duplicates.
    It does not reject or delete any complaint.
    """

    from django.utils import timezone
    from datetime import timedelta

    # Prepare the incoming complaint text.
    new_text = clean_complaint_text(title, description)

    # Define the earliest date to include in the comparison.
    cutoff_date = timezone.now() - timedelta(
        days=DUPLICATE_LOOKBACK_DAYS
    )

    # Retrieve recent complaints from the database.
    queryset = Complaint.objects.filter(
        created_at__gte=cutoff_date
    ).exclude(
        status=Complaint.Status.REJECTED
    )

    # Exclude the current complaint when checking an existing record.
    if exclude_complaint_id is not None:
        queryset = queryset.exclude(
            id=exclude_complaint_id
        )

    # Compare complaints within the same category.
    queryset = queryset.filter(category=category)

    # Load candidate complaints from the database.
    existing_complaints = list(queryset)

    # Clean the text of every existing complaint.
    existing_texts = [
        clean_complaint_text(
            complaint.title,
            complaint.description
        )
        for complaint in existing_complaints
    ]

    # Calculate all text similarities in one operation.
    similarity_scores = calculate_text_similarities(
        new_text,
        existing_texts
    )

    # Prepare a list for possible duplicate matches.
    possible_duplicates = []

    # Compare each existing complaint with its similarity score.
    for existing, text_similarity in zip(
        existing_complaints,
        similarity_scores
    ):

        # Determine whether both complaints have GPS coordinates.
        has_both_locations = (
            latitude is not None
            and longitude is not None
            and existing.latitude is not None
            and existing.longitude is not None
        )

        # Calculate geographical distance when coordinates exist.
        distance_km = None

        if has_both_locations:
            distance_km = calculate_distance_km(
                latitude,
                longitude,
                existing.latitude,
                existing.longitude
            )

        # Check whether the complaints are geographically close.
        nearby = (
            distance_km is not None
            and distance_km <= LOCATION_DISTANCE_KM
        )

        # Text similarity identifies possible duplicates.
        # Location is additional supporting information.
        if text_similarity >= TEXT_SIMILARITY_THRESHOLD:

            possible_duplicates.append({
                "complaint_id": existing.id,
                "title": existing.title,
                "category": existing.category,
                "status": existing.status,
                "text_similarity": text_similarity,
                "distance_km": (
                    round(distance_km, 3)
                    if distance_km is not None
                    else None
                ),
                "nearby": nearby,
            })

    # Show the strongest text matches first.
    possible_duplicates.sort(
        key=lambda item: item["text_similarity"],
        reverse=True
    )

    # Return the duplicate detection results.
    return {
        "is_possible_duplicate": bool(possible_duplicates),
        "matches": possible_duplicates,
        "message": (
            "Possible duplicate complaints were found."
            if possible_duplicates
            else "No possible duplicates were found."
        )
    }
