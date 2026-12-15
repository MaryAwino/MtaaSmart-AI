import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

// Reusable map for displaying verified community complaint coordinates.
function CommunityHotspotMap({
    hotspots = [],
    gpsReports = [],
    nearbyComplaints = [],
    height = '450px'
}) {
    // Nairobi is the default map centre when no GPS reports exist.
    const defaultCentre = [-1.286389, 36.817223]

    // Group GPS complaints that share exactly the same coordinates.
    // This prevents markers from hiding one another on the map.
    const groupedGpsReports = Object.values(
        gpsReports.reduce((groups, report) => {
            const coordinateKey =
                `${report.latitude},${report.longitude}`

            if (!groups[coordinateKey]) {
                groups[coordinateKey] = {
                    latitude: report.latitude,
                    longitude: report.longitude,
                    reports: []
                }
            }

            groups[coordinateKey].reports.push(report)

            return groups
        }, {})
    )

    // Choose a map centre from the available GPS information.
    const firstReport = gpsReports[0] || nearbyComplaints[0]

    const firstHotspot = hotspots[0]

    const mapCentre = firstReport
        ? [
            Number(firstReport.latitude),
            Number(firstReport.longitude)
        ]
        : firstHotspot
            ? [
                Number(firstHotspot.latitude),
                Number(firstHotspot.longitude)
            ]
            : defaultCentre

    return (
        <div
            className="card border-0 shadow-sm"
            style={{ borderRadius: '12px' }}
        >
            <div className="card-body p-3">

                <h5 className="fw-bold mb-3">
                    <i className="bi bi-map me-2 text-primary"></i>
                    Community Complaint Map
                </h5>

                {/* Map legend */}
                <div className="d-flex flex-wrap gap-3 mb-3 small">

                    <span>
                        <span className="text-primary">●</span>
                        GPS Complaints
                    </span>

                    <span>
                        <span className="text-danger">●</span>
                        Geographical Hotspots
                    </span>

                    <span>
                        <span className="text-warning">●</span>
                        Nearby Unresolved Reports
                    </span>

                </div>

                <MapContainer
                    center={mapCentre}
                    zoom={12}
                    scrollWheelZoom={true}
                    style={{
                        height,
                        width: '100%',
                        borderRadius: '10px'
                    }}
                >

                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* Grouped GPS complaint markers */}
                    {groupedGpsReports.map((group, index) => (
                        <CircleMarker
                            key={`gps-group-${index}`}
                            center={[
                                Number(group.latitude),
                                Number(group.longitude)
                            ]}
                            radius={10}
                            pathOptions={{
                                color: '#0d6efd',
                                fillColor: '#0d6efd',
                                fillOpacity: 0.8
                            }}
                        >
                            <Popup>
                                <strong>
                                    GPS Location: {group.reports.length} Report(s)
                                </strong>

                                {group.reports.map((report) => (
                                    <div key={report.complaint_id} className="mt-2">
                                        <hr />

                                        <strong>{report.title}</strong>

                                        <br />

                                        Category: {report.category}

                                        <br />

                                        Status: {report.status}

                                        <br />

                                        Location: {report.location}
                                    </div>
                                ))}
                            </Popup>
                        </CircleMarker>
                    ))}

                    {/* Geographical hotspot markers */}
                    {hotspots.map((hotspot) => (
                        <CircleMarker
                            key={`hotspot-${hotspot.cluster_id}`}
                            center={[
                                Number(hotspot.latitude),
                                Number(hotspot.longitude)
                            ]}
                            radius={14}
                            pathOptions={{
                                color: '#dc3545',
                                fillColor: '#dc3545',
                                fillOpacity: 0.6
                            }}
                        >
                            <Popup>
                                <strong>
                                    Geographical Hotspot
                                </strong>

                                <br />

                                Total reports: {hotspot.total_complaints}

                                <br />

                                Unresolved: {hotspot.unresolved_complaints}

                                <br />

                                Severity: {hotspot.severity}

                                <br />

                                Latitude: {hotspot.latitude}

                                <br />

                                Longitude: {hotspot.longitude}
                            </Popup>
                        </CircleMarker>
                    ))}

                    {/* Nearby unresolved complaint markers */}
                    {nearbyComplaints.map((complaint, index) => (
                        <CircleMarker
                            key={`nearby-${index}`}
                            center={[
                                Number(complaint.latitude),
                                Number(complaint.longitude)
                            ]}
                            radius={9}
                            pathOptions={{
                                color: '#ffc107',
                                fillColor: '#ffc107',
                                fillOpacity: 0.9
                            }}
                        >
                            <Popup>
                                <strong>{complaint.title}</strong>

                                <br />

                                Category: {complaint.category}

                                <br />

                                Status: {complaint.status}

                                <br />

                                Distance: {complaint.distance_km} km

                                <br />

                                Location: {complaint.location}
                            </Popup>
                        </CircleMarker>
                    ))}

                </MapContainer>

            </div>
        </div>
    )
}

export default CommunityHotspotMap