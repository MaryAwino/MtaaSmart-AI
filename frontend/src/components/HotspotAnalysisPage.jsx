
import { useEffect, useState } from 'react'

// Import the shared Axios client.
// It automatically handles the application's authentication token.
import api from '../api/axios'

// Import the reusable interactive community complaint map.
import CommunityHotspotMap from './CommunityHotspotMap'

// Main page for administrator community hotspot analysis.
function HotspotAnalysisPage() {

    // Store the hotspot analysis returned by Django.
    const [analysis, setAnalysis] = useState(null)

    // Track whether analysis is still being loaded.
    const [loading, setLoading] = useState(true)

    // Store an error if the API request fails.
    const [error, setError] = useState('')

    // Fetch hotspot analysis when this page loads.
    useEffect(() => {

        api.get('/complaints/hotspots/')
            .then((response) => {

                // Save the analysis returned by the backend.
                setAnalysis(response.data)

            })
            .catch((err) => {

                // Display the error returned by the backend.
                setError(
                    err.response?.data?.detail ||
                    'Unable to load community hotspot analysis.'
                )

            })
            .finally(() => {

                // Stop displaying the loading indicator.
                setLoading(false)

            })

    }, [])

    // Display a loading message while retrieving the analysis.
    if (loading) {
        return (
            <main className="container-fluid p-4">
                <p className="text-secondary">
                    Loading community hotspot analysis...
                </p>
            </main>
        )
    }

    // Display an error if the analysis request fails.
    if (error) {
        return (
            <main className="container-fluid p-4">
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            </main>
        )
    }


    // Extract summary statistics returned by the backend.
    const summary = analysis?.summary || {}

    // Display the hotspot analysis page.
    return (
        <main className="container-fluid p-4">

            {/* Page heading */}
            <section className="mb-4">
                <h3 className="fw-bold">
                    Community Hotspot Analysis
                </h3>

                <p className="text-secondary">
                    Identify recurring community problems, monitor complaint
                    patterns and support better resource allocation.
                </p>
            </section>

            {/* Key analysis statistics */}
            <section className="row g-3 mb-4">

                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                Total Complaints
                            </p>
                            <h3 className="fw-bold">
                                {summary.total_complaints ?? 0}
                            </h3>
                            <small className="text-secondary">
                                All recorded community reports
                            </small>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                Unresolved Complaints
                            </p>
                            <h3 className="fw-bold text-warning">
                                {summary.unresolved_complaints ?? 0}
                            </h3>
                            <small className="text-secondary">
                                Reports requiring attention
                            </small>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                GPS-enabled Reports
                            </p>
                            <h3 className="fw-bold">
                                {summary.gps_enabled_complaints ?? 0}
                            </h3>
                            <small className="text-secondary">
                                Reports with geographical coordinates
                            </small>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                GPS Coverage
                            </p>
                            <h3 className="fw-bold">
                                {Number(summary.gps_coverage_percentage ?? 0).toFixed(2)}%
                            </h3>
                            <small className="text-secondary">
                                Reports containing GPS coordinates
                            </small>
                        </div>
                    </div>
                </div>

            </section>

            {/* Interactive geographical complaint map */}
            <section className="mb-4">
                <CommunityHotspotMap
                    hotspots={
                        analysis?.geographical_analysis?.hotspots || []
                    }
                    gpsReports={
                        analysis?.geographical_analysis?.gps_reports || []
                    }
                />
            </section>


            {/* Geographical hotspot analysis */}
            <section className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-2">
                        Geographical Hotspots
                    </h5>

                    <p className="text-secondary small">
                        Locations where multiple GPS-enabled complaints
                        are concentrated within approximately 500 metres.
                    </p>

                    {/* Display geographical analysis results. */}
                    {analysis?.geographical_analysis?.hotspots?.length > 0 ? (

                        <div className="table-responsive">
                            <table className="table table-hover align-middle">

                                <thead>
                                    <tr>
                                        <th>Hotspot</th>
                                        <th>Reports</th>
                                        <th>Unresolved</th>
                                        <th>Severity</th>
                                        <th>Location Coordinates</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {analysis.geographical_analysis.hotspots.map((hotspot) => (
                                        <tr key={hotspot.cluster_id}>

                                            <td>
                                                <strong>
                                                    Hotspot {hotspot.cluster_id + 1}
                                                </strong>
                                            </td>

                                            <td>{hotspot.total_complaints}</td>

                                            <td>{hotspot.unresolved_complaints}</td>

                                            <td>
                                                <span className="badge bg-warning text-dark">
                                                    {hotspot.severity}
                                                </span>
                                            </td>

                                            <td>
                                                {Number(hotspot.center_latitude).toFixed(6)},
                                                {' '}
                                                {Number(hotspot.center_longitude).toFixed(6)}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                    ) : (

                        <div className="alert alert-info mb-0">
                            <h6 className="fw-bold">
                                Not enough geographical data
                            </h6>

                            <p className="mb-2">
                                {analysis?.geographical_analysis?.message ||
                                    'More GPS-enabled complaints are needed to identify geographical hotspots.'}
                            </p>

                            <small>
                                GPS-enabled complaints:
                                {' '}
                                {analysis?.geographical_analysis?.gps_complaints_count ?? 0}
                            </small>
                        </div>

                    )}

                </div>

            </section>


            {/* Recurring complaint locations */}
            <section className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-2">
                        Recurring Complaint Locations
                    </h5>

                    <p className="text-secondary small mb-4">
                        Locations with multiple reports based on matching
                        normalized location descriptions.
                    </p>

                    {analysis?.recurring_locations?.length > 0 ? (

                        <div className="table-responsive">
                            <table className="table table-hover align-middle">

                                <thead>
                                    <tr>
                                        <th>Location</th>
                                        <th>Total Reports</th>
                                        <th>Unresolved</th>
                                        <th>Resolved / Closed</th>
                                        <th>Severity</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {analysis.recurring_locations.map((location, index) => (

                                        <tr key={`${location.location}-${index}`}>

                                            <td>
                                                <strong>{location.location}</strong>
                                            </td>

                                            <td>{location.total_complaints}</td>

                                            <td>
                                                <span className="text-warning fw-semibold">
                                                    {location.unresolved_complaints}
                                                </span>
                                            </td>

                                            <td>{location.resolved_or_closed_complaints}</td>

                                            <td>
                                                <span className={`badge ${location.severity === 'HIGH'
                                                    ? 'bg-danger'
                                                    : location.severity === 'MEDIUM'
                                                        ? 'bg-warning text-dark'
                                                        : 'bg-secondary'
                                                    }`}>
                                                    {location.severity}
                                                </span>
                                            </td>

                                        </tr>

                                    ))}
                                </tbody>

                            </table>
                        </div>

                    ) : (

                        <div className="alert alert-light border mb-0">
                            No recurring complaint locations have been identified yet.
                        </div>

                    )}

                </div>

            </section>


            {/* Data-driven analysis insights and recommendations */}
            <section className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <h5 className="fw-bold mb-2">
                        Analysis Insights and Recommendations
                    </h5>

                    <p className="text-secondary small mb-4">
                        Observations generated from recorded complaint
                        patterns to support administrative decisions.
                    </p>

                    {/* GPS data coverage insight */}
                    {Number(summary.gps_coverage_percentage ?? 0) < 50 && (
                        <div className="alert alert-warning">
                            <h6 className="fw-bold">
                                Low GPS Data Coverage
                            </h6>

                            <p className="mb-2">
                                Only {Number(
                                    summary.gps_coverage_percentage ?? 0
                                ).toFixed(2)}% of complaints contain GPS coordinates.
                                This limits geographical hotspot detection.
                            </p>

                            <strong>Recommendation:</strong>
                            {' '}
                            Encourage citizens to enable location access
                            when submitting community reports.
                        </div>
                    )}

                    {/* Repeated location insights */}
                    {analysis?.recurring_locations?.map((location, index) => (
                        <div
                            className="border rounded p-3 mb-3"
                            key={`${location.location}-insight-${index}`}
                        >
                            <h6 className="fw-bold">
                                Repeated Reports: {location.location}
                            </h6>

                            <p className="mb-2">
                                {location.total_complaints} complaints
                                have been reported at this location.
                                {' '}
                                {location.unresolved_complaints} remain unresolved.
                            </p>

                            {location.unresolved_complaints > 0 ? (
                                <p className="mb-0 text-warning">
                                    <strong>Recommendation:</strong>
                                    {' '}
                                    Review outstanding reports and consider
                                    prioritising follow-up at this location.
                                </p>
                            ) : (
                                <p className="mb-0 text-success">
                                    <strong>Observation:</strong>
                                    {' '}
                                    All recorded reports at this location
                                    are resolved or closed.
                                </p>
                            )}
                        </div>
                    ))}

                    {/* No recurring location message */}
                    {(!analysis?.recurring_locations ||
                        analysis.recurring_locations.length === 0) && (
                            <p className="text-secondary mb-0">
                                No repeated complaint locations have been
                                identified in the current dataset.
                            </p>
                        )}

                    <small className="text-secondary">
                        These insights are based on recorded complaint
                        data and are not independent verification of
                        conditions at the reported locations.
                    </small>

                </div>

            </section>




        </main>
    )
}

export default HotspotAnalysisPage
