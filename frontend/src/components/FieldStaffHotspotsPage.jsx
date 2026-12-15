
import { useEffect, useState } from 'react'
import api from '../api/axios'

// Import the reusable interactive community complaint map.
import CommunityHotspotMap from './CommunityHotspotMap'

// Separate read-only hotspot workspace for field staff.
function FieldStaffHotspotsPage() {

    // Store the hotspot analysis returned by Django.
    const [analysis, setAnalysis] = useState(null)

    // Track the API loading state.
    const [loading, setLoading] = useState(true)

    // Store any API error messages.
    const [error, setError] = useState('')

    // Retrieve hotspot analysis for the logged-in field staff member.
    const fetchHotspotAnalysis = async () => {

        try {

            // Request the restricted hotspot analysis from the backend.
            const response = await api.get('/complaints/hotspots/')

            // Store the returned analysis.
            setAnalysis(response.data)

            // Clear any previous error.
            setError('')

        } catch (err) {

            // Display a useful error returned by Django.
            setError(
                err.response?.data?.detail ||
                'Unable to retrieve community hotspot analysis.'
            )

        } finally {

            // Stop displaying the loading indicator.
            setLoading(false)

        }
    }

    // Load hotspot analysis when the page opens.
    useEffect(() => {
        fetchHotspotAnalysis()
    }, [])

    // Extract nearby complaint information from the API response.
    const nearbyAnalysis = analysis?.nearby_unresolved_reports

    // Store nearby reports, or an empty array when none are available.
    const nearbyComplaints = nearbyAnalysis?.nearby_complaints || []

    // Retrieve recurring complaint locations from the hotspot analysis.
    const recurringLocations = analysis?.recurring_locations || []

    // Retrieve geographical hotspot clusters for the field staff member.
    const geographicalHotspots =
        analysis?.geographical_analysis?.hotspots || []

    // Retrieve GPS-enabled complaints from the staff member's assignments.
    const gpsReports =
        analysis?.geographical_analysis?.gps_reports || []

    return (
        <section className="mb-4">

            {/* Page heading */}
            <div className="mb-4">
                <h4 className="fw-bold mb-1">
                    <i className="bi bi-geo-alt me-2 text-primary"></i>
                    Community Hotspots
                </h4>

                <p className="text-secondary mb-0">
                    Explore unresolved community reports around your active
                    assignment locations.
                </p>
            </div>

            {/* Loading feedback */}
            {loading && (
                <div className="alert alert-info">
                    <div className="spinner-border spinner-border-sm me-2"
                        role="status">
                    </div>
                    Analysing nearby community reports...
                </div>
            )}

            {/* API error feedback */}
            {!loading && error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Display analysis after a successful API response. */}
            {!loading && !error && analysis && (
                <>

                    {/* Nearby analysis information */}
                    <div className="card border-0 shadow-sm mb-4"
                        style={{ borderRadius: '12px' }}>
                        <div className="card-body p-4">

                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                                <div>
                                    <h5 className="fw-bold mb-1">
                                        Nearby Unresolved Reports
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        Reports within your assigned work areas.
                                    </p>
                                </div>

                                <span className="badge bg-primary rounded-pill fs-6">
                                    {nearbyComplaints.length} Reports
                                </span>

                            </div>

                            <hr />

                            <p className="mb-0">
                                <strong>Search radius:</strong>{' '}
                                {nearbyAnalysis?.search_radius_km ?? 'Not available'} km
                            </p>

                            {/* Explain when no GPS reference location exists. */}
                            {!nearbyAnalysis?.reference_locations_available && (
                                <div className="alert alert-warning mt-3 mb-0">
                                    <i className="bi bi-exclamation-triangle me-2"></i>
                                    {nearbyAnalysis?.message ||
                                        'Nearby geographical analysis is currently unavailable.'}
                                </div>
                            )}

                            {/* Explain when no nearby unresolved reports are found. */}
                            {nearbyAnalysis?.reference_locations_available &&
                                nearbyComplaints.length === 0 && (
                                    <div className="alert alert-info mt-3 mb-0">
                                        <i className="bi bi-info-circle me-2"></i>
                                        {nearbyAnalysis.message}
                                    </div>
                                )}

                        </div>
                    </div>

                    {/* Interactive map showing assigned GPS reports and nearby unresolved reports */}
                    <section className="mb-4">
                        <CommunityHotspotMap
                            hotspots={geographicalHotspots}
                            gpsReports={gpsReports}
                            nearbyComplaints={nearbyComplaints}
                        />
                    </section>

                    {/* Display nearby unresolved complaints. */}
                    {nearbyComplaints.length > 0 && (
                        <div className="row g-3">

                            {nearbyComplaints.map((complaint, index) => (

                                <div className="col-12 col-lg-6"
                                    key={`${complaint.title}-${index}`}>

                                    <div className="card border-0 shadow-sm h-100"
                                        style={{ borderRadius: '12px' }}>

                                        <div className="card-body p-4">

                                            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">

                                                <h5 className="fw-bold mb-0">
                                                    {complaint.title}
                                                </h5>

                                                <span className="badge bg-warning text-dark">
                                                    {complaint.status.replaceAll('_', ' ')}
                                                </span>

                                            </div>

                                            <p className="mb-2">
                                                <strong>Category:</strong>{' '}
                                                {complaint.category}
                                            </p>

                                            <p className="mb-2">
                                                <strong>Location:</strong>{' '}
                                                {complaint.location}
                                            </p>

                                            <p className="mb-3">
                                                <strong>Distance:</strong>{' '}
                                                {complaint.distance_km} km
                                            </p>

                                            <p className="small text-secondary mb-3">
                                                Reported:{' '}
                                                {new Date(complaint.created_at).toLocaleString()}
                                            </p>

                                            {/* Open the report location without exposing assignment controls. */}
                                            <a
                                                href={`https://www.google.com/maps?q=${complaint.latitude},${complaint.longitude}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline-primary btn-sm"
                                            >
                                                <i className="bi bi-map me-2"></i>
                                                View Location
                                            </a>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>
                    )}

                    {/* Recurring Complaint Locations */}
                    <div className="card border-0 shadow-sm mt-4"
                        style={{ borderRadius: '12px' }}>
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-1">
                                <i className="bi bi-geo-alt me-2 text-primary"></i>
                                Recurring Complaint Locations
                            </h5>

                            <p className="text-secondary mb-3">
                                Locations where similar community reports have been
                                submitted repeatedly.
                            </p>

                            {recurringLocations.length === 0 ? (
                                <div className="alert alert-info mb-0">
                                    No recurring complaint locations have been identified.
                                </div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead>
                                            <tr>
                                                <th>Location</th>
                                                <th>Total Reports</th>
                                                <th>Unresolved</th>
                                                <th>Severity</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {recurringLocations.map((location, index) => (
                                                <tr key={`${location.location}-${index}`}>
                                                    <td>{location.location}</td>
                                                    <td>{location.total_complaints}</td>
                                                    <td>{location.unresolved_complaints}</td>
                                                    <td>
                                                        <span className="badge bg-secondary">
                                                            {location.severity}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Explain the limits of the nearby analysis. */}
                    <div className="alert alert-light border mt-4">
                        <i className="bi bi-shield-check me-2 text-success"></i>
                        These reports are provided for geographical awareness only.
                        They are not assigned to you. Only administrators can
                        allocate new assignments.
                    </div>

                </>
            )}

        </section>
    )
}

export default FieldStaffHotspotsPage
