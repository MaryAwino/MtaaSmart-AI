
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
        <div className="container citizen-portal py-4">



            {/* Citizen portal header */}
            <div className="portal-header">

                {/* Branding and welcome message */}
                <div className="portal-brand">
                    <div className="portal-brand-icon">
                        <i className="bi bi-geo-alt-fill"></i>
                    </div>

                    <div>
                        <h2 className="fw-bold mb-1">MtaaSmart AI</h2>
                        <p className="text-secondary mb-0">
                            Welcome, {user.username}. Report and monitor community problems.
                        </p>
                    </div>
                </div>

                {/* Logout button stays on the far right */}
                <button
                    type="button"
                    className="btn portal-logout-btn"
                    onClick={onLogout}
                >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                </button>

            </div>

            {/* Full-width horizontal navigation */}
            <nav className="portal-horizontal-nav" aria-label="Citizen navigation">

                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setCurrentPage('dashboard')}
                >
                    <i className="bi bi-grid-1x2"></i>
                    <span>Dashboard</span>
                </button>

                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'submit' ? 'active' : ''}`}
                    onClick={() => setCurrentPage('submit')}
                >
                    <i className="bi bi-plus-circle"></i>
                    <span>Submit Complaint</span>
                </button>

                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'my-complaints' ? 'active' : ''}`}
                    onClick={() => {
                        setCurrentPage('my-complaints')
                        fetchMyComplaints()
                    }}
                >
                    <i className="bi bi-clipboard-check"></i>
                    <span>My Complaints</span>
                </button>

                {/* Navigate to the separate complaint progress page. */}
                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'complaint-progress' ? 'active' : ''}`}
                    onClick={() => {
                        setCurrentPage('complaint-progress')
                        fetchMyComplaints()
                    }}
                >
                    <i className="bi bi-activity"></i>
                    <span>Complaint Progress</span>
                </button>

                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'notifications' ? 'active' : ''}`}
                    onClick={() => setCurrentPage('notifications')}
                >
                    <i className="bi bi-bell"></i>
                    <span>Notifications</span>
                </button>

            </nav>


            {/* Main portal content starts here. */}
            <main className="portal-main">


                {/* CITIZEN DASHBOARD */}
                {currentPage === 'dashboard' && (
                    <div className="portal-dashboard py-4">

                        {/* Combined dashboard introduction and community welcome banner */}
                        <div className="citizen-welcome-banner mb-4">

                            {/* LEFT SECTION: Dashboard introduction and welcome message */}
                            <div className="citizen-welcome-content">

                                <h2>My Dashboard</h2>

                                <p className="citizen-dashboard-intro">
                                    Welcome, {user?.username}. Here's an overview of your community reports.
                                </p>

                                <h3>Building Better Communities Together</h3>

                                <p className="citizen-welcome-description">
                                    Report local challenges, track progress and help improve your neighbourhood.
                                </p>

                                <span className="citizen-welcome-label">
                                    Your Community Dashboard
                                </span>

                            </div>

                            {/* RIGHT SECTION: Community photograph */}
                            <div className="citizen-welcome-image-container">
                                <img
                                    src="/community-banner.jpg"
                                    alt="Community neighbourhood"
                                    className="citizen-welcome-image"
                                />
                            </div>

                        </div>



                        {/* Complaint statistics */}
                        <div className="row g-3 mb-4">

                            {/* Total complaints card - blue theme. */}
                            <div className="col-12 col-sm-6 col-xl-3">
                                <div className="card border-0 shadow-sm p-3 h-100"
                                    style={{ backgroundColor: '#e0f2fe', borderRadius: '12px' }}>

                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h6 style={{ color: '#0369a1' }}>My Complaints</h6>
                                            <h3 className="fw-bold mb-0" style={{ color: '#0c4a6e' }}>
                                                {complaints.length}
                                            </h3>
                                        </div>

                                        <i className="bi bi-file-earmark-text"
                                            style={{ fontSize: '2rem', color: '#0284c7' }}></i>
                                    </div>
                                </div>
                            </div>

                            {/* Pending complaints card - amber theme. */}
                            <div className="col-md-3">
                                <div className="card border-0 shadow-sm p-3 h-100"
                                    style={{ backgroundColor: '#fef3c7', borderRadius: '12px' }}>

                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h6 style={{ color: '#b45309' }}>Pending Review</h6>
                                            <h3 className="fw-bold mb-0" style={{ color: '#78350f' }}>
                                                {complaints.filter(c =>
                                                    ['SUBMITTED', 'UNDER_REVIEW'].includes(c.status)
                                                ).length}
                                            </h3>
                                        </div>

                                        <i className="bi bi-clock-history"
                                            style={{ fontSize: '2rem', color: '#d97706' }}></i>
                                    </div>
                                </div>
                            </div>

                            {/* In-progress complaints card - teal theme. */}
                            <div className="col-md-3">
                                <div className="card border-0 shadow-sm p-3 h-100"
                                    style={{ backgroundColor: '#ccfbf1', borderRadius: '12px' }}>

                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h6 style={{ color: '#0f766e' }}>In Progress</h6>
                                            <h3 className="fw-bold mb-0" style={{ color: '#134e4a' }}>
                                                {complaints.filter(c =>
                                                    c.status === 'IN_PROGRESS' || c.status === 'ASSIGNED'
                                                ).length}
                                            </h3>
                                        </div>

                                        <i className="bi bi-arrow-repeat"
                                            style={{ fontSize: '2rem', color: '#0d9488' }}></i>
                                    </div>
                                </div>
                            </div>

                            {/* Resolved complaints card - green theme. */}
                            <div className="col-md-3">
                                <div className="card border-0 shadow-sm p-3 h-100"
                                    style={{ backgroundColor: '#dcfce7', borderRadius: '12px' }}>

                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h6 style={{ color: '#15803d' }}>Resolved / Closed</h6>
                                            <h3 className="fw-bold mb-0" style={{ color: '#14532d' }}>
                                                {complaints.filter(c =>
                                                    ['RESOLVED', 'CLOSED'].includes(c.status)
                                                ).length}
                                            </h3>
                                        </div>

                                        <i className="bi bi-check-circle"
                                            style={{ fontSize: '2rem', color: '#16a34a' }}></i>
                                    </div>
                                </div>
                            </div>

                        </div>



                        {/* Quick actions */}
                        <div className="card border-0 shadow-sm p-4 mb-4">

                            <h5 className="fw-bold mb-3">Quick Actions</h5>

                            <div className="row g-3">

                                {/* Submit Complaint - blue theme. */}
                                <div className="col-md-4">
                                    <button
                                        type="button"
                                        className="btn w-100 d-flex align-items-center gap-3 p-3 text-start"
                                        style={{
                                            backgroundColor: '#e0f2fe',
                                            color: '#075985',
                                            border: '1px solid #bae6fd',
                                            borderRadius: '10px'
                                        }}
                                        onClick={() => setCurrentPage('submit')}
                                    >
                                        <i className="bi bi-plus-circle"
                                            style={{ fontSize: '1.8rem' }}></i>

                                        <span>
                                            <strong className="d-block">Submit Complaint</strong>
                                            <small>Report a community problem</small>
                                        </span>
                                    </button>
                                </div>

                                {/* Track Complaints - teal theme. */}
                                <div className="col-md-4">
                                    <button
                                        type="button"
                                        className="btn w-100 d-flex align-items-center gap-3 p-3 text-start"
                                        style={{
                                            backgroundColor: '#ccfbf1',
                                            color: '#115e59',
                                            border: '1px solid #99f6e4',
                                            borderRadius: '10px'
                                        }}
                                        onClick={() => {
                                            setCurrentPage('complaint-progress')
                                            fetchMyComplaints()
                                        }}
                                    >
                                        <i className="bi bi-clipboard2-check"
                                            style={{ fontSize: '1.8rem' }}></i>

                                        <span>
                                            <strong className="d-block">Track Complaints</strong>
                                            <small>Check your report progress</small>
                                        </span>
                                    </button>
                                </div>

                                {/* Notifications - amber theme. */}
                                <div className="col-md-4">
                                    <button
                                        type="button"
                                        className="btn w-100 d-flex align-items-center gap-3 p-3 text-start"
                                        style={{
                                            backgroundColor: '#fef3c7',
                                            color: '#92400e',
                                            border: '1px solid #fde68a',
                                            borderRadius: '10px'
                                        }}
                                        onClick={() => setCurrentPage('notifications')}
                                    >
                                        <i className="bi bi-bell"
                                            style={{ fontSize: '1.8rem' }}></i>

                                        <span>
                                            <strong className="d-block">Notifications</strong>
                                            <small>View your latest updates</small>
                                        </span>
                                    </button>
                                </div>

                            </div>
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
                                                            <span
                                                                className={`badge ${complaint.status === 'CLOSED' || complaint.status === 'RESOLVED'
                                                                    ? 'status-resolved'
                                                                    : complaint.status === 'REJECTED'
                                                                        ? 'status-rejected'
                                                                        : complaint.status === 'IN_PROGRESS'
                                                                            ? 'status-in-progress'
                                                                            : complaint.status === 'ASSIGNED'
                                                                                ? 'status-assigned'
                                                                                : complaint.status === 'UNDER_REVIEW'
                                                                                    ? 'status-under-review'
                                                                                    : complaint.status === 'REOPENED'
                                                                                        ? 'status-reopened'
                                                                                        : 'status-submitted'
                                                                    }`}
                                                            >
                                                                {complaint.status.replaceAll('_', ' ')}
                                                            </span>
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
                                                        <strong>Text Analysis Score:</strong>{' '}
                                                        {selectedComplaint.ai_confidence !== null
                                                            ? `${(Number(selectedComplaint.ai_confidence) * 100).toFixed(2)}%`
                                                            : 'Unavailable'}
                                                    </p>

                                                    <p className="small text-muted">
                                                        This score represents the AI model's assessment of the written
                                                        complaint against the available categories. It is not a calibrated
                                                        probability or a guarantee that the suggested category is correct.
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
                                                        <strong>Relative Similarity Score:</strong>{' '}
                                                        {selectedComplaint.ai_image_confidence !== null
                                                            ? `${(Number(selectedComplaint.ai_image_confidence) * 100).toFixed(2)}%`
                                                            : 'Unavailable'}
                                                    </p>

                                                    <p className="small text-muted">
                                                        This score represents relative similarity between the submitted
                                                        photograph and the available category descriptions. It is not a
                                                        calibrated probability or a guarantee that the predicted category is correct.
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

                {/* CITIZEN COMPLAINT PROGRESS */}
                {currentPage === 'complaint-progress' && (
                    <div className="portal-dashboard py-4">

                        <h4 className="fw-bold mb-2">
                            <i className="bi bi-activity me-2"></i>
                            Complaint Progress
                        </h4>

                        <p className="text-secondary mb-4">
                            Select a complaint to view its progress and status updates.
                        </p>

                        {/* Display complaint retrieval errors. */}
                        {complaintError && (
                            <div className="alert alert-danger">
                                {complaintError}
                            </div>
                        )}

                        {/* Show a loading message while complaints are retrieved. */}
                        {loadingComplaints && (
                            <p className="text-secondary">
                                Loading your complaints...
                            </p>
                        )}

                        {/* Show a message when no complaints exist. */}
                        {!loadingComplaints &&
                            !complaintError &&
                            complaints.length === 0 && (
                                <div className="alert alert-info">
                                    You have no complaints to track yet.
                                </div>
                            )}

                        {/* Display complaints as selectable cards. */}
                        {!loadingComplaints && complaints.length > 0 && (
                            <div className="row g-3 mb-4">

                                {complaints.map((complaint) => (
                                    <div className="col-12 col-md-6 col-xl-4"
                                        key={complaint.id}>

                                        <button
                                            type="button"
                                            className="card border-0 shadow-sm p-3 h-100 w-100 text-start"
                                            onClick={() =>
                                                fetchComplaintDetails(complaint.id)
                                            }
                                        >
                                            <h6 className="fw-bold">
                                                #{complaint.id} - {complaint.title}
                                            </h6>

                                            <p className="text-secondary small mb-2">
                                                {complaint.category}
                                            </p>

                                            <span className="badge bg-primary align-self-start">
                                                {complaint.status_label}
                                            </span>

                                            <small className="text-muted mt-2">
                                                Submitted: {new Date(
                                                    complaint.created_at
                                                ).toLocaleDateString()}
                                            </small>

                                            <span className="text-primary small mt-2">
                                                View progress
                                                <i className="bi bi-arrow-right ms-2"></i>
                                            </span>
                                        </button>

                                    </div>
                                ))}

                            </div>
                        )}

                        {/* Display selected complaint progress. */}
                        {(selectedComplaint || loadingDetails || detailsError) && (
                            <div className="card border-0 shadow-sm">
                                <div className="card-body p-4">

                                    <h5 className="fw-bold mb-3">
                                        {selectedComplaint
                                            ? `Progress History - Complaint #${selectedComplaint.id}`
                                            : 'Complaint Progress Details'}
                                    </h5>

                                    {detailsError && (
                                        <div className="alert alert-danger">
                                            {detailsError}
                                        </div>
                                    )}

                                    {loadingDetails && (
                                        <p className="text-secondary">
                                            Loading complaint progress...
                                        </p>
                                    )}

                                    {!loadingDetails && selectedComplaint && (
                                        <>
                                            <h6 className="fw-bold">
                                                {selectedComplaint.title}
                                            </h6>

                                            <p>
                                                <strong>Current Status:</strong>{' '}
                                                {selectedComplaint.status_label}
                                            </p>

                                            <p>
                                                <strong>Department:</strong>{' '}
                                                {selectedComplaint.department_name || 'Not assigned'}
                                            </p>

                                            <hr />

                                            <h6 className="fw-bold mb-3">
                                                Status Updates
                                            </h6>

                                            {selectedComplaint.status_history?.length > 0 ? (
                                                <div className="list-group">

                                                    {selectedComplaint.status_history.map((history) => (
                                                        <div
                                                            className="list-group-item"
                                                            key={history.id}
                                                        >

                                                            <div className="d-flex justify-content-between flex-wrap">
                                                                <strong>
                                                                    {history.previous_status
                                                                        ? `${history.previous_status} → ${history.new_status}`
                                                                        : history.new_status}
                                                                </strong>

                                                                <small className="text-secondary">
                                                                    {new Date(
                                                                        history.created_at
                                                                    ).toLocaleString()}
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
                                        </>
                                    )}

                                </div>
                            </div>
                        )}

                    </div>
                )}

                {/* CITIZEN NOTIFICATIONS */}
                {currentPage === 'notifications' && (
                    <NotificationsPage />
                )}

            </main>
        </div>
    )
}

export default CitizenPortal
