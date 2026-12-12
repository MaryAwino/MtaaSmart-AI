
import { useEffect, useState } from 'react'
import api from '../api/axios'

// Reuse the shared notifications page for the citizen portal.
import NotificationsPage from './NotificationsPage'

// Citizen portal for submitting and tracking community complaints.
// Receive the authenticated user's profile and shared logout function.
function CitizenPortal({ user, onLogout }) {

    // Store the citizen's selected portal page.
    const [currentPage, setCurrentPage] = useState('dashboard') // Default to the dashboard page.

    // Store the complaint form information.
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'ROADS',
        location: '',
        latitude: '',
        longitude: '',
    })

    // Store an optional complaint photograph.
    const [image, setImage] = useState(null)

    // Track form submission progress.
    const [loading, setLoading] = useState(false)

    // Store success or error messages.
    const [message, setMessage] = useState('')

    // Store duplicate detection results returned by Django.
    const [duplicateAnalysis, setDuplicateAnalysis] = useState(null)

    // Store complaints submitted by the authenticated citizen.
    const [complaints, setComplaints] = useState([])

    // Store the complaint currently selected for detailed viewing.
    const [selectedComplaint, setSelectedComplaint] = useState(null)

    // Track whether complaint details are being retrieved.
    const [loadingDetails, setLoadingDetails] = useState(false)

    // Store errors encountered while retrieving complaint details.
    const [detailsError, setDetailsError] = useState('')
    // Track whether the complaint list is being loaded.
    const [loadingComplaints, setLoadingComplaints] = useState(false)

    // Store errors encountered while retrieving complaints.
    const [complaintError, setComplaintError] = useState('')

    // Retrieve complaints submitted by the authenticated citizen.
    async function fetchMyComplaints() {

        // Show the complaint-list loading indicator.
        setLoadingComplaints(true)

        // Clear the previously selected complaint.
        setSelectedComplaint(null)

        // Clear any error from a previous complaint-list request.
        setComplaintError('')

        // Clear any previous retrieval error.
        setDetailsError('')
        try {

            // Request complaints from the authenticated user's API endpoint.
            // Django automatically returns only complaints belonging to this citizen.
            const response = await api.get('/complaints/')

            // Store the returned complaint records.
            setComplaints(response.data)

        } catch (error) {

            // Display an appropriate error if retrieval fails.
            setComplaintError(
                error.response?.data?.detail ||
                'Unable to load your complaints. Please try again.'
            )

        } finally {

            // Stop the loading indicator.
            setLoadingComplaints(false)
        }
    }

    // Load the citizen's complaints automatically when the portal opens.
    useEffect(() => {
        fetchMyComplaints()
    }, [])

    // Retrieve the full details of one selected complaint.
    async function fetchComplaintDetails(complaintId) {

        // Show the loading indicator.
        setLoadingDetails(true)

        // Clear any previous retrieval error.
        setDetailsError('')

        // Hide previously displayed details while loading the new complaint.
        setSelectedComplaint(null)

        try {

            // Request the selected complaint from the Django API.
            const response = await api.get(`/complaints/${complaintId}/`)

            // Store the returned complaint details.
            setSelectedComplaint(response.data)

        } catch (error) {

            // Display an error if the request fails.
            setDetailsError(
                error.response?.data?.detail ||
                'Unable to load complaint details. Please try again.'
            )

        } finally {

            // Stop the loading indicator.
            setLoadingDetails(false)
        }
    }

    // Define the stages a complaint passes through during resolution.
    const complaintStages = [
        'SUBMITTED',
        'UNDER_REVIEW',
        'ASSIGNED',
        'IN_PROGRESS',
        'RESOLVED',
        'CLOSED'
    ]

    // Determine the current progress stage of a complaint.
    function getComplaintProgress(status) {

        // Rejected complaints follow a separate outcome.
        if (status === 'REJECTED') {
            return -1
        }

        // Reopened complaints return to the assessment stage.
        if (status === 'REOPENED') {
            return 1
        }

        // Find the complaint's position in the normal workflow.
        return complaintStages.indexOf(status)
    }

    // Update a form field when the citizen enters information.
    function handleChange(event) {
        const { name, value } = event.target

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }))
    }


    // Capture the citizen's current GPS location.
    function getCurrentLocation() {

        // Check whether the browser supports GPS location access.
        if (!navigator.geolocation) {
            setMessage('Your browser does not support GPS location.')
            return
        }

        // Inform the citizen that location retrieval has started.
        setMessage('Requesting your current location...')

        // Request the citizen's current geographic coordinates.
        navigator.geolocation.getCurrentPosition(

            // Execute this callback when GPS coordinates are retrieved.
            (position) => {

                // Extract latitude and longitude from the GPS response.
                const latitude = position.coords.latitude
                const longitude = position.coords.longitude

                // Automatically update the complaint form.
                setFormData((previousData) => ({
                    ...previousData,
                    latitude: latitude.toString(),
                    longitude: longitude.toString(),
                }))

                // Confirm successful location capture.
                setMessage('Your GPS location has been captured successfully!')
            },

            // Handle GPS permission and location retrieval errors.
            (error) => {
                setMessage(
                    'Unable to retrieve your location: ' + error.message
                )
            },

            // Configure GPS accuracy and retrieval timeout.
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0,
            }
        )
    }


    // Submit the complaint and optional photograph to Django.
    async function handleSubmit(event) {
        event.preventDefault()

        setLoading(true)
        setMessage('')
        setDuplicateAnalysis(null)

        try {
            // FormData supports sending both text fields and image files.
            const complaintData = new FormData()

            Object.entries(formData).forEach(([key, value]) => {
                if (value !== '') {
                    complaintData.append(key, value)
                }
            })

            // Attach the selected image when one has been provided.
            if (image) {
                complaintData.append('image', image)
            }

            // Send the complaint to the Django complaint endpoint.
            const response = await api.post('/complaints/', complaintData)

            // Display the duplicate analysis returned by the backend.
            setDuplicateAnalysis(response.data.duplicate_analysis)

            // Confirm that the complaint was submitted.
            setMessage('Your complaint has been submitted successfully.')

            // Clear the form after successful submission.
            setFormData({
                title: '',
                description: '',
                category: 'ROADS',
                location: '',
                latitude: '',
                longitude: '',
            })

            setImage(null)

        } catch (error) {
            // Display the server's validation message where available.
            setMessage(
                error.response?.data?.detail ||
                'Unable to submit your complaint. Please check your information and try again.'
            )

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container py-4">


            {/* Citizen portal heading and logout button. */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                {/* Keep the portal title and welcome message together on the left. */}
                <div>
                    <h2 className="fw-bold mb-1">MtaaSmart AI</h2>

                    <p className="text-secondary mb-0">
                        Welcome, {user.username}. Report and monitor community problems.
                    </p>
                </div>

                {/* Position Logout on the far right. */}
                <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={onLogout}
                >
                    Logout
                </button>

            </div>


            {/* Citizen navigation. */}
            <div className="d-flex flex-wrap gap-2 mb-4">

                {/* Return to the citizen dashboard. */}
                <button
                    className={`btn ${currentPage === 'dashboard'
                        ? 'btn-primary'
                        : 'btn-outline-primary'
                        }`}
                    onClick={() => setCurrentPage('dashboard')}
                >
                    Dashboard
                </button>

                <button
                    className={`btn ${currentPage === 'submit'
                        ? 'btn-primary'
                        : 'btn-outline-primary'
                        }`}
                    onClick={() => setCurrentPage('submit')}
                >
                    Submit Complaint
                </button>

                {/* Open the complaint tracking page and retrieve the citizen's complaints. */}
                <button
                    className={`btn ${currentPage === 'my-complaints'
                        ? 'btn-primary'
                        : 'btn-outline-primary'
                        }`}
                    onClick={() => {
                        // Navigate to the complaint tracking page.
                        setCurrentPage('my-complaints')

                        // Retrieve the citizen's complaints from Django.
                        fetchMyComplaints()
                    }}
                >
                    My Complaints
                </button>

                {/* Open the citizen's notifications page. */}
                <button
                    className={`btn ${currentPage === 'notifications'
                        ? 'btn-primary'
                        : 'btn-outline-primary'
                        }`}
                    onClick={() => setCurrentPage('notifications')}
                >
                    Notifications
                </button>

            </div>

            {/* CITIZEN DASHBOARD */}
            {currentPage === 'dashboard' && (
                <div className="container-fluid py-4">

                    <h3 className="mb-2">My Dashboard</h3>
                    <p className="text-muted mb-4">
                        Welcome, {user?.username}. Here's an overview of your community reports.
                    </p>

                    {/* Complaint statistics */}
                    <div className="row g-3 mb-4">

                        <div className="col-md-3">
                            <div className="card shadow-sm p-3">
                                <h6 className="text-muted">My Complaints</h6>
                                <h3>{complaints.length}</h3>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow-sm p-3">
                                <h6 className="text-muted">Pending Review</h6>
                                <h3>
                                    {complaints.filter(c =>
                                        ['SUBMITTED', 'UNDER_REVIEW'].includes(c.status)
                                    ).length}
                                </h3>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow-sm p-3">
                                <h6 className="text-muted">In Progress</h6>
                                <h3>
                                    {complaints.filter(c =>
                                        c.status === 'IN_PROGRESS' || c.status === 'ASSIGNED'
                                    ).length}
                                </h3>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="card shadow-sm p-3">
                                <h6 className="text-muted">Resolved / Closed</h6>
                                <h3>
                                    {complaints.filter(c =>
                                        ['RESOLVED', 'CLOSED'].includes(c.status)
                                    ).length}
                                </h3>
                            </div>
                        </div>

                    </div>

                    {/* Quick actions */}
                    <div className="card shadow-sm p-4 mb-4">
                        <h5 className="mb-3">Quick Actions</h5>

                        <div className="d-flex flex-wrap gap-2">
                            <button
                                className="btn btn-primary"
                                onClick={() => setCurrentPage('submit')}
                            >
                                Submit a Complaint
                            </button>

                            <button
                                className="btn btn-outline-primary"
                                onClick={() => setCurrentPage('my-complaints')}
                            >
                                Track My Complaints
                            </button>
                        </div>
                    </div>

                    {/* Complaint progress overview */}
                    <div className="card shadow-sm p-4 mb-4">
                        <h5 className="mb-3">Complaint Progress</h5>

                        {complaints.length === 0 ? (
                            <p className="text-muted">
                                Your complaint progress will appear here after you submit a report.
                            </p>
                        ) : (
                            complaints.map((complaint) => {
                                const currentStage = getComplaintProgress(complaint.status)

                                return (
                                    <div key={complaint.id} className="mb-4">
                                        {/* Display the complaint title and current status with clear spacing. */}
                                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">

                                            <strong>{complaint.title}</strong>

                                            <span className="badge bg-primary">
                                                {complaint.status.replaceAll('_', ' ')}
                                            </span>

                                        </div>

                                        {currentStage === -1 ? (
                                            <div className="alert alert-danger py-2 mb-0">
                                                This complaint has been rejected.
                                            </div>
                                        ) : (
                                            <div className="d-flex flex-wrap gap-2">
                                                {complaintStages.map((stage, index) => (
                                                    <div
                                                        key={stage}
                                                        className={`text-center flex-fill p-2 rounded ${index < currentStage
                                                            ? 'bg-success text-white'
                                                            : index === currentStage
                                                                ? 'bg-primary text-white fw-bold'
                                                                : 'bg-light text-muted'
                                                            }`}
                                                        style={{ minWidth: '90px' }}
                                                    >
                                                        <small>
                                                            {stage.replaceAll('_', ' ')}
                                                        </small>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {complaint.status === 'REOPENED' && (
                                            <small className="text-warning">
                                                This complaint has been reopened for further review.
                                            </small>
                                        )}
                                    </div>
                                )
                            })
                        )}
                    </div>

                    {/* Recent complaints */}
                    <div className="card shadow-sm p-4">

                        <h5 className="mb-3">Recent Complaints</h5>

                        {loadingComplaints ? (
                            <p>Loading your complaints...</p>
                        ) : complaints.length === 0 ? (
                            <p className="text-muted">
                                You haven't submitted any complaints yet.
                            </p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead>
                                        <tr>
                                            <th>Complaint</th>
                                            <th>Category</th>
                                            <th>Status</th>
                                            <th>Date Submitted</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {[...complaints]
                                            .sort((a, b) =>
                                                new Date(b.created_at) - new Date(a.created_at)
                                            )
                                            .slice(0, 5)
                                            .map(complaint => (
                                                <tr key={complaint.id}>
                                                    <td>{complaint.title}</td>
                                                    <td>{complaint.category}</td>
                                                    <td>
                                                        {complaint.status.replaceAll('_', ' ')}
                                                    </td>
                                                    <td>
                                                        {new Date(complaint.created_at).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                </div>
            )}

            {currentPage === 'submit' && (
                <div className="card border-0 shadow-sm">
                    <div className="card-body p-4">

                        <h4 className="fw-bold mb-3">
                            Report a Community Problem
                        </h4>

                        <p className="text-secondary">
                            Provide details about the problem so the relevant department
                            can review it.
                        </p>

                        {message && (
                            <div className="alert alert-info" role="alert">
                                {message}
                            </div>
                        )}

                        {duplicateAnalysis?.is_possible_duplicate && (
                            <div className="alert alert-warning" role="alert">
                                <h6 className="fw-bold">Possible Duplicate Complaint</h6>

                                <p>{duplicateAnalysis.message}</p>

                                {duplicateAnalysis.matches.map((match) => (
                                    <div key={match.complaint_id} className="mb-2">
                                        <strong>{match.title}</strong>
                                        <div className="small">
                                            Complaint #{match.complaint_id} · {match.status} ·
                                            Similarity: {(match.text_similarity * 100).toFixed(1)}%
                                        </div>
                                    </div>
                                ))}

                                <p className="small mb-0">
                                    You can still submit your complaint. This warning does
                                    not automatically reject it.
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">Complaint Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    className="form-control"
                                    value={formData.title}
                                    onChange={handleChange}
                                    maxLength={200}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Category</label>
                                <select
                                    name="category"
                                    className="form-select"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="ROADS">Roads</option>
                                    <option value="WASTE">Waste Management</option>
                                    <option value="WATER">Water</option>
                                    <option value="DRAINAGE">Drainage</option>
                                    <option value="HEALTH">Public Health</option>
                                    <option value="LIGHTING">Street Lighting</option>
                                    <option value="ENVIRONMENT">Environment</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    className="form-control"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Describe where the problem is located"
                                    required
                                />
                            </div>


                            {/* Allow citizens to capture their current GPS location. */}
                            <div className="d-flex flex-wrap gap-2 mb-4">

                                <label className="form-label fw-semibold">
                                    GPS Location (Optional)
                                </label>

                                <p className="text-secondary small">
                                    Capture your current location to help administrators
                                    identify exactly where the community problem occurred.
                                </p>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={getCurrentLocation}
                                >
                                    <i className="bi bi-geo-alt me-2"></i>
                                    Use My Current Location
                                </button>

                                {/* Display the captured GPS coordinates. */}
                                {formData.latitude && formData.longitude && (
                                    <div className="alert alert-success mt-3 mb-0">

                                        <strong>Location captured successfully!</strong>

                                        <div className="small mt-2">
                                            Latitude: {formData.latitude}
                                        </div>

                                        <div className="small">
                                            Longitude: {formData.longitude}
                                        </div>

                                    </div>
                                )}

                            </div>


                            <div className="d-flex flex-wrap gap-2 mb-4">
                                <label className="form-label">
                                    Photograph (optional, maximum 5 MB)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="form-control"
                                    onChange={(event) =>
                                        setImage(event.target.files?.[0] || null)
                                    }
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Submitting...' : 'Submit Complaint'}
                            </button>

                        </form>
                    </div>
                </div>
            )}


            {currentPage === 'my-complaints' && (
                <>
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">

                            {/* Citizen complaint tracking heading. */}
                            <h4 className="fw-bold mb-3">My Complaints</h4>

                            {/* Display errors returned by the backend. */}
                            {complaintError && (
                                <div className="alert alert-danger">
                                    {complaintError}
                                </div>
                            )}

                            {/* Display a loading message while complaints are retrieved. */}
                            {loadingComplaints && (
                                <p className="text-secondary">
                                    Loading your complaints...
                                </p>
                            )}

                            {/* Display a message when the citizen has no complaints. */}
                            {!loadingComplaints &&
                                !complaintError &&
                                complaints.length === 0 && (
                                    <div className="alert alert-info">
                                        You have not submitted any complaints yet.
                                    </div>
                                )}

                            {/* Display the citizen's complaint records. */}
                            {!loadingComplaints && complaints.length > 0 && (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">

                                        <thead>
                                            <tr>
                                                <th>Reference</th>
                                                <th>Complaint</th>
                                                <th>Category</th>
                                                <th>Status</th>
                                                <th>Department</th>
                                                <th>Date Submitted</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {complaints.map((complaint) => (
                                                <tr key={complaint.id}>
                                                    <td>#{complaint.id}</td>

                                                    <td>{complaint.title}</td>

                                                    <td>{complaint.category}</td>

                                                    <td>
                                                        <span className="badge bg-primary">
                                                            {complaint.status_label}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        {complaint.department_name || 'Not assigned'}
                                                    </td>

                                                    <td>
                                                        {new Date(
                                                            complaint.created_at
                                                        ).toLocaleDateString()}
                                                    </td>

                                                    {/* Allow citizens to open an individual complaint. */}
                                                    <td>
                                                        <button
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() => fetchComplaintDetails(complaint.id)}
                                                        >
                                                            View Details
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>

                                    </table>
                                </div>
                            )}

                        </div>
                    </div>

                    {/* Display the selected complaint's full details. */}
                    {(selectedComplaint || loadingDetails || detailsError) && (
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-body p-4">

                                <h4 className="fw-bold mb-3">
                                    {selectedComplaint
                                        ? `Complaint Details #${selectedComplaint.id}`
                                        : 'Complaint Details'}
                                </h4>

                                {/* Display errors when details cannot be retrieved. */}
                                {detailsError && (
                                    <div className="alert alert-danger">
                                        {detailsError}
                                    </div>
                                )}

                                {/* Show a loading message during retrieval. */}
                                {loadingDetails && (
                                    <p className="text-secondary">
                                        Loading complaint details...
                                    </p>
                                )}

                                {!loadingDetails && selectedComplaint && (
                                    <>
                                        <p>
                                            <strong>Title:</strong>{' '}
                                            {selectedComplaint.title}
                                        </p>

                                        <p>
                                            <strong>Description:</strong>{' '}
                                            {selectedComplaint.description}
                                        </p>

                                        <p>
                                            <strong>Category:</strong>{' '}
                                            {selectedComplaint.category}
                                        </p>


                                        {/* Display the written location and saved GPS coordinates. */}
                                        <div className="mb-3">

                                            <p>
                                                <strong>Location:</strong>{' '}
                                                {selectedComplaint.location}
                                            </p>

                                            {/* Check whether both GPS coordinates are available. */}
                                            {selectedComplaint.latitude !== null &&
                                                selectedComplaint.latitude !== undefined &&
                                                selectedComplaint.latitude !== '' &&
                                                selectedComplaint.longitude !== null &&
                                                selectedComplaint.longitude !== undefined &&
                                                selectedComplaint.longitude !== '' ? (

                                                <div className="alert alert-light border">

                                                    <h6 className="fw-bold">
                                                        <i className="bi bi-geo-alt me-2"></i>
                                                        GPS Coordinates
                                                    </h6>

                                                    <p className="mb-1">
                                                        <strong>Latitude:</strong>{' '}
                                                        {selectedComplaint.latitude}
                                                    </p>

                                                    <p className="mb-2">
                                                        <strong>Longitude:</strong>{' '}
                                                        {selectedComplaint.longitude}
                                                    </p>

                                                    {/* Open the complaint coordinates in Google Maps. */}
                                                    <a
                                                        href={`https://www.google.com/maps?q=${selectedComplaint.latitude},${selectedComplaint.longitude}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-sm btn-outline-primary"
                                                    >
                                                        <i className="bi bi-map me-2"></i>
                                                        View on Google Maps
                                                    </a>

                                                </div>

                                            ) : (
                                                <p className="text-secondary small">
                                                    GPS coordinates were not provided for this complaint.
                                                </p>
                                            )}

                                        </div>


                                        {/* Display the uploaded complaint photograph when available. */}
                                        {selectedComplaint.image && (
                                            <div className="mb-3">
                                                <strong>Submitted Photograph:</strong>

                                                <div className="mt-2">
                                                    <img
                                                        src={selectedComplaint.image}
                                                        alt="Photograph submitted with this complaint"
                                                        className="img-fluid rounded"
                                                        style={{ maxWidth: '400px', maxHeight: '300px' }}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <p>
                                            <strong>Status:</strong>{' '}
                                            {selectedComplaint.status_label}
                                        </p>

                                        <p>
                                            <strong>Department:</strong>{' '}
                                            {selectedComplaint.department_name || 'Not assigned'}
                                        </p>

                                        {/* Display the AI text classification results. */}
                                        {selectedComplaint.ai_suggested_category && (
                                            <div className="mt-4 p-3 bg-light rounded">
                                                <h5 className="fw-bold">AI Complaint Analysis</h5>

                                                <p>
                                                    <strong>Suggested Category:</strong>{' '}
                                                    {selectedComplaint.ai_suggested_category}
                                                </p>

                                                <p>
                                                    <strong>Confidence Score:</strong>{' '}
                                                    {selectedComplaint.ai_confidence !== null
                                                        ? `${(Number(selectedComplaint.ai_confidence) * 100).toFixed(2)}%`
                                                        : 'Unavailable'}
                                                </p>

                                                <p className="mb-0">
                                                    {selectedComplaint.ai_analysis_notes}
                                                </p>
                                            </div>
                                        )}

                                        {/* Display the AI image recognition results. */}
                                        {selectedComplaint.ai_image_category && (
                                            <div className="mt-3 p-3 bg-light rounded">
                                                <h5 className="fw-bold">AI Image Recognition</h5>

                                                <p>
                                                    <strong>Detected Category:</strong>{' '}
                                                    {selectedComplaint.ai_image_category}
                                                </p>

                                                <p>
                                                    <strong>Similarity Score:</strong>{' '}
                                                    {selectedComplaint.ai_image_confidence !== null
                                                        ? `${(Number(selectedComplaint.ai_image_confidence) * 100).toFixed(2)}%`
                                                        : 'Unavailable'}
                                                </p>

                                                <p className="mb-0">
                                                    {selectedComplaint.ai_image_analysis_notes}
                                                </p>
                                            </div>
                                        )}

                                        {/* Warn when the text and image AI predictions disagree. */}
                                        {selectedComplaint.ai_suggested_category &&
                                            selectedComplaint.ai_image_category &&
                                            selectedComplaint.ai_suggested_category !== selectedComplaint.ai_image_category && (
                                                <div className="mt-3 p-3 alert alert-warning">
                                                    <h6 className="fw-bold">AI Analysis Difference</h6>

                                                    <p className="mb-0">
                                                        The text analysis suggests{' '}
                                                        <strong>{selectedComplaint.ai_suggested_category}</strong>,
                                                        while the photograph suggests{' '}
                                                        <strong>{selectedComplaint.ai_image_category}</strong>.
                                                        These results differ. Please review the complaint before making
                                                        a decision.
                                                    </p>
                                                </div>
                                            )}

                                        {/* Display the complaint's status history. */}
                                        <div className="mt-4">
                                            <h5 className="fw-bold mb-3">Complaint Progress History</h5>

                                            {selectedComplaint.status_history?.length > 0 ? (
                                                <div className="list-group">
                                                    {selectedComplaint.status_history.map((history) => (
                                                        <div className="list-group-item" key={history.id}>

                                                            <div className="d-flex justify-content-between flex-wrap">
                                                                <strong>
                                                                    {history.previous_status
                                                                        ? `${history.previous_status} → ${history.new_status}`
                                                                        : history.new_status}
                                                                </strong>

                                                                <small className="text-secondary">
                                                                    {new Date(history.created_at).toLocaleString()}
                                                                </small>
                                                            </div>

                                                            <p className="mb-1">
                                                                {history.note || 'No additional note provided.'}
                                                            </p>

                                                            <small className="text-secondary">
                                                                Updated by: {history.changed_by_username || 'System'}
                                                            </small>

                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-secondary">
                                                    No status updates have been recorded yet.
                                                </p>
                                            )}
                                        </div>
                                    </>
                                )}

                                {/* Close the details panel. */}
                                <button
                                    className="btn btn-outline-secondary mt-2"
                                    onClick={() => {
                                        // Clear the currently displayed complaint.
                                        setSelectedComplaint(null)

                                        // Clear any previous details-loading error.
                                        setDetailsError('')
                                    }}
                                >
                                    Close Details
                                </button>

                            </div>
                        </div>
                    )}
                </>
            )}

            {/* CITIZEN NOTIFICATIONS */}
            {currentPage === 'notifications' && (
                <NotificationsPage />
            )}


        </div>
    )
}

export default CitizenPortal
