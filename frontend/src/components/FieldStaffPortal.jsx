
import { useState, useEffect } from 'react'
import api from '../api/axios'
import NotificationsPage from './NotificationsPage'

// Separate workspace for authenticated field staff.
function FieldStaffPortal({ user, onLogout }) {

    // Track the page currently displayed in the field staff portal.
    const [currentPage, setCurrentPage] = useState('dashboard')

    // Remember which page the staff member opened the task from.
    const [previousPage, setPreviousPage] = useState('dashboard')

    // Store the assignments belonging to the logged-in staff member.
    const [assignments, setAssignments] = useState([])

    // Track whether assignments are still loading.
    const [loading, setLoading] = useState(true)

    // Store errors returned while loading assignments.
    const [error, setError] = useState('')

    // Store success messages after status updates.
    const [successMessage, setSuccessMessage] = useState('')

    // Store the ID of the assignment currently being updated.
    const [updatingAssignment, setUpdatingAssignment] = useState(null)


    // Store the complaint selected by the field staff member.
    const [selectedComplaint, setSelectedComplaint] = useState(null)

    // Store the assignment linked to the selected complaint.
    const [selectedAssignment, setSelectedAssignment] = useState(null)

    // Track the loading state while complaint details are retrieved.
    const [loadingDetails, setLoadingDetails] = useState(false)

    // Store errors encountered while retrieving complaint details.
    const [detailsError, setDetailsError] = useState('')

    // Store the note entered by field staff when updating complaint progress.
    const [statusNote, setStatusNote] = useState('')
    // Retrieve the full complaint details for a selected assignment.
    const handleViewComplaint = async (assignment) => {

        // Remember the current page before opening complaint details.
        setPreviousPage(currentPage)

        // Remember the assignment whose complaint details are being opened.
        setSelectedAssignment(assignment)

        // Open the dedicated complaint details page.
        setCurrentPage('details')

        // Clear any previous complaint details or errors.
        setSelectedComplaint(null)
        setDetailsError('')

        // Display a loading indicator while retrieving the details.
        setLoadingDetails(true)

        try {

            // Request the complaint linked to this assignment.

            console.log('Selected assignment:', assignment)
            console.log('Complaint ID:', assignment.complaint)
            const response = await api.get(
                `/complaints/${assignment.complaint}/`
            )

            // Store the retrieved complaint details.
            setSelectedComplaint(response.data)

        } catch (err) {

            // Display an error if the complaint cannot be retrieved.
            setDetailsError(
                err.response?.data?.detail ||
                'Unable to load complaint details.'
            )

        } finally {

            // Stop displaying the loading indicator.
            setLoadingDetails(false)

        }

    }

    // Retrieve the logged-in staff member's assignments.
    const fetchAssignments = async () => {

        try {

            // Request the latest assignments from the backend.
            const response = await api.get('/assignments/')

            // Update the assignment list displayed in the portal.
            setAssignments(response.data)

            // Clear any previous loading error.
            setError('')

        } catch (err) {

            // Display a useful error if the request fails.
            setError(
                err.response?.data?.detail ||
                'Unable to load your assignments.'
            )

        } finally {

            // Stop displaying the loading indicator.
            setLoading(false)

        }

    }

    // Load assignments when the portal first opens.
    useEffect(() => {

        fetchAssignments()

    }, [])

    // Update the status of a complaint through the approved Django workflow.
    const handleStatusUpdate = async (newStatus) => {

        // Make sure a complaint has been selected.
        if (!selectedComplaint) {
            return
        }

        // Store the selected complaint ID for the API request.
        const complaintId = selectedComplaint.id

        // Clear previous messages.
        setSuccessMessage('')
        setDetailsError('')

        // Indicate that this assignment is being updated.
        setUpdatingAssignment(complaintId)

        try {

            // Send the requested status and staff note to Django.
            await api.patch(
                `/complaints/${complaintId}/status/`,
                {
                    status: newStatus,
                    note: statusNote,
                }
            )

            // Retrieve the latest complaint details after the update.
            const response = await api.get(
                `/complaints/${complaintId}/`
            )

            // Display the updated complaint information.
            setSelectedComplaint(response.data)

            // Clear the note after a successful update.
            setStatusNote('')

            // Confirm the successful status update.
            setSuccessMessage(
                `Complaint status updated to ${newStatus.replaceAll('_', ' ')}.`
            )

            // Retrieve the latest assignment statuses from the backend.
            await fetchAssignments()

        } catch (err) {

            // Display the error returned by Django where available.
            setDetailsError(
                err.response?.data?.detail ||
                'Unable to update complaint status.'
            )

        } finally {

            // Stop the updating indicator.
            setUpdatingAssignment(null)

        }

    }


    // Calculate the total number of assignments.
    const totalAssignments = assignments.length

    // Count assignments that are still active.
    const activeAssignments = assignments.filter(
        (assignment) => assignment.status === 'ACTIVE'
    ).length

    // Count completed assignments.
    const completedAssignments = assignments.filter(
        (assignment) => assignment.status === 'COMPLETED'
    ).length

    // Count cancelled assignments.
    const cancelledAssignments = assignments.filter(
        (assignment) => assignment.status === 'CANCELLED'
    ).length


    return (
        <main className="container field-staff-portal py-4">

            {/* Field Staff portal header */}
            <div className="portal-header">

                {/* Branding and welcome message */}
                <div className="portal-brand">
                    <div className="portal-brand-icon">
                        <i className="bi bi-geo-alt-fill"></i>
                    </div>

                    <div>
                        <h2 className="fw-bold mb-1">MtaaSmart AI</h2>
                        <p className="text-secondary mb-0">
                            Welcome, {user.username}. Manage your assigned community work.
                        </p>
                    </div>
                </div>

                {/* Logout button */}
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
            <nav className="portal-horizontal-nav" aria-label="Field staff navigation">

                {/* Dashboard */}
                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                    onClick={() => setCurrentPage('dashboard')}
                >
                    <i className="bi bi-grid-1x2"></i>
                    <span>Dashboard</span>
                </button>

                {/* My Assignments */}
                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'assignments' ? 'active' : ''}`}
                    onClick={() => {
                        setCurrentPage('assignments')
                        fetchAssignments()
                    }}
                >
                    <i className="bi bi-clipboard-check"></i>
                    <span>My Assignments</span>
                </button>

                {/* Notifications */}
                <button
                    type="button"
                    className={`portal-horizontal-link ${currentPage === 'notifications' ? 'active' : ''}`}
                    onClick={() => setCurrentPage('notifications')}
                >
                    <i className="bi bi-bell"></i>
                    <span>Notifications</span>
                </button>

            </nav>



            {/* Main field staff content starts here. */}
            <section className="portal-main">


                {/* Display dashboard content only when Dashboard is selected. */}
                {currentPage === 'dashboard' && (
                    <>


                        {/* Field Staff dashboard welcome section */}
                        <div className="staff-welcome-banner mb-4">

                            {/* LEFT COLUMN: Dashboard introduction and welcome text */}
                            <div className="staff-welcome-content">

                                <h2>My Dashboard</h2>

                                <p className="staff-dashboard-intro">
                                    Welcome, {user.username}. Here's an overview of your assigned work.
                                </p>

                                <h3>Making a Difference on the Ground</h3>

                                <p className="staff-welcome-description">
                                    Manage your assignments, update progress and help build better communities.
                                </p>

                                <span className="staff-welcome-label">
                                    Field Staff Workspace
                                </span>

                            </div>

                            {/* RIGHT COLUMN: Community fieldwork photograph */}
                            <div className="staff-welcome-image-container">
                                <img
                                    src="/field-workers.jpg"
                                    alt="Community field workers"
                                    className="staff-welcome-image"
                                />
                            </div>

                        </div>

                        {/* Assignment statistics */}
                        <section className="row g-3 mb-4">

                            {/* Total assignments - soft blue */}
                            <div className="col-12 col-md-6 col-xl-3">
                                <div
                                    className="card border-0 shadow-sm h-100"
                                    style={{ backgroundColor: '#e0f2fe', borderRadius: '12px' }}
                                >
                                    <div className="card-body d-flex align-items-center justify-content-between">
                                        <div>
                                            <p className="small mb-1" style={{ color: '#0369a1' }}>
                                                Total Assignments
                                            </p>
                                            <h3 className="fw-bold mb-0" style={{ color: '#075985' }}>
                                                {loading ? '...' : totalAssignments}
                                            </h3>
                                        </div>
                                        <i className="bi bi-clipboard-data fs-2" style={{ color: '#0284c7' }}></i>
                                    </div>
                                </div>
                            </div>

                            {/* Active assignments - soft amber */}
                            <div className="col-12 col-md-6 col-xl-3">
                                <div
                                    className="card border-0 shadow-sm h-100"
                                    style={{ backgroundColor: '#fef3c7', borderRadius: '12px' }}
                                >
                                    <div className="card-body d-flex align-items-center justify-content-between">
                                        <div>
                                            <p className="small mb-1" style={{ color: '#b45309' }}>
                                                Active Assignments
                                            </p>
                                            <h3 className="fw-bold mb-0" style={{ color: '#92400e' }}>
                                                {loading ? '...' : activeAssignments}
                                            </h3>
                                        </div>
                                        <i className="bi bi-clock-history fs-2" style={{ color: '#d97706' }}></i>
                                    </div>
                                </div>
                            </div>

                            {/* Completed assignments - soft green */}
                            <div className="col-12 col-md-6 col-xl-3">
                                <div
                                    className="card border-0 shadow-sm h-100"
                                    style={{ backgroundColor: '#dcfce7', borderRadius: '12px' }}
                                >
                                    <div className="card-body d-flex align-items-center justify-content-between">
                                        <div>
                                            <p className="small mb-1" style={{ color: '#15803d' }}>
                                                Completed Assignments
                                            </p>
                                            <h3 className="fw-bold mb-0" style={{ color: '#166534' }}>
                                                {loading ? '...' : completedAssignments}
                                            </h3>
                                        </div>
                                        <i className="bi bi-check-circle fs-2" style={{ color: '#16a34a' }}></i>
                                    </div>
                                </div>
                            </div>

                            {/* Cancelled assignments - soft rose */}
                            <div className="col-12 col-md-6 col-xl-3">
                                <div
                                    className="card border-0 shadow-sm h-100"
                                    style={{ backgroundColor: '#ffe4e6', borderRadius: '12px' }}
                                >
                                    <div className="card-body d-flex align-items-center justify-content-between">
                                        <div>
                                            <p className="small mb-1" style={{ color: '#be123c' }}>
                                                Cancelled Assignments
                                            </p>
                                            <h3 className="fw-bold mb-0" style={{ color: '#9f1239' }}>
                                                {loading ? '...' : cancelledAssignments}
                                            </h3>
                                        </div>
                                        <i className="bi bi-x-circle fs-2" style={{ color: '#e11d48' }}></i>
                                    </div>
                                </div>
                            </div>

                        </section>




                        {/* Display active work on the dashboard instead of every assignment. */}
                        <section className="mb-4">

                            {/* Section heading and navigation to all assignments */}
                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
                                <div>
                                    <h4 className="fw-bold mb-1">My Active Work</h4>
                                    <p className="text-secondary mb-0">
                                        Tasks currently assigned to you.
                                    </p>
                                </div>

                                {/* Open the complete assignment list */}
                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => setCurrentPage('assignments')}
                                >
                                    View All Assignments
                                </button>
                            </div>

                            {/* Display loading feedback */}
                            {loading && (
                                <p className="text-secondary">
                                    Loading your active tasks...
                                </p>
                            )}

                            {/* Display errors returned by the backend */}
                            {!loading && error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            {/* Display a friendly message when no active work exists */}
                            {!loading && !error && activeAssignments === 0 && (
                                <div
                                    className="card border-0 shadow-sm p-4 text-center"
                                    style={{ backgroundColor: '#f1f5f9', borderRadius: '12px' }}
                                >
                                    <i className="bi bi-clipboard-check fs-1 text-secondary mb-2"></i>
                                    <h5 className="fw-bold">No Active Assignments</h5>
                                    <p className="text-secondary mb-0">
                                        You currently have no active assignments.
                                        Your completed and cancelled assignments remain available
                                        under My Assignments.
                                    </p>
                                </div>
                            )}

                            {/* Display only assignments that are still active */}
                            <div className="row g-3">

                                {assignments
                                    .filter((assignment) => assignment.status === 'ACTIVE')
                                    .map((assignment) => (

                                        <div className="col-12 col-lg-6" key={assignment.id}>

                                            {/* Individual active assignment card */}
                                            <div
                                                className="card border-0 shadow-sm h-100"
                                                style={{ borderRadius: '12px', borderLeft: '4px solid #0f9d8a' }}
                                            >
                                                <div className="card-body p-4">

                                                    {/* Assignment title and active status */}
                                                    <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                                                        <h5 className="fw-bold mb-0">
                                                            {assignment.complaint_title}
                                                        </h5>

                                                        <span
                                                            className="badge rounded-pill"
                                                            style={{
                                                                backgroundColor: '#ccfbf1',
                                                                color: '#0f766e'
                                                            }}
                                                        >
                                                            <i className="bi bi-circle-fill me-1"></i>
                                                            Active
                                                        </span>
                                                    </div>

                                                    {/* Assignment identification */}
                                                    <p className="mb-2">
                                                        <i className="bi bi-hash me-2 text-secondary"></i>
                                                        <strong>Assignment ID:</strong> #{assignment.id}
                                                    </p>

                                                    {/* Department responsible for the work */}
                                                    <p className="mb-2">
                                                        <i className="bi bi-building me-2 text-secondary"></i>
                                                        <strong>Department:</strong>{' '}
                                                        {assignment.department_name}
                                                    </p>

                                                    {/* Assignment deadline */}
                                                    <p className="mb-2">
                                                        <i className="bi bi-calendar-event me-2 text-secondary"></i>
                                                        <strong>Due date:</strong>{' '}
                                                        {assignment.due_date || 'Not specified'}
                                                    </p>

                                                    {/* Instructions provided by the administrator */}
                                                    <div className="mb-3">
                                                        <strong>
                                                            <i className="bi bi-info-circle me-2 text-secondary"></i>
                                                            Instructions
                                                        </strong>
                                                        <p className="text-secondary mb-0 mt-1">
                                                            {assignment.notes || 'No additional instructions.'}
                                                        </p>
                                                    </div>

                                                    {/* Open the complaint and update work progress */}
                                                    <button
                                                        className="btn btn-primary"
                                                        onClick={() => handleViewComplaint(assignment)}
                                                    >
                                                        <i className="bi bi-eye me-2"></i>
                                                        View Task Details
                                                    </button>

                                                </div>
                                            </div>

                                        </div>

                                    ))}

                            </div>

                        </section>


                    </>
                )}

                {/* Display feedback while the dedicated details page loads. */}
                {currentPage === 'details' && loadingDetails && (
                    <div className="alert alert-info">
                        Loading complaint details...
                    </div>
                )}

                {/* Display errors encountered while retrieving complaint details. */}
                {currentPage === 'details' && detailsError && (
                    <div className="alert alert-danger">
                        {detailsError}
                    </div>
                )}

                {/* Display confirmation after a successful status update. */}
                {currentPage === 'details' && successMessage && (
                    <div className="alert alert-success">
                        {successMessage}
                    </div>
                )}

                {/* Display the redesigned complaint details page. */}
                {currentPage === 'details' && selectedComplaint && (

                    <section className="mt-4">

                        {/* Complaint details heading and current status */}
                        <div className="card border-0 shadow-sm mb-4"
                            style={{ borderRadius: '12px' }}>
                            <div className="card-body p-4">

                                <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">

                                    <div>
                                        <p className="small text-secondary mb-1">
                                            COMPLAINT #{selectedComplaint.id}
                                        </p>

                                        <h4 className="fw-bold mb-2">
                                            {selectedComplaint.title}
                                        </h4>

                                        <p className="text-secondary mb-0">
                                            Complaint Details and Work Management
                                        </p>
                                    </div>

                                    {/* Colour-coded complaint status */}
                                    <span className={`status-badge status-${(selectedComplaint.status || 'submitted').toLowerCase().replaceAll('_', '-')}`}>
                                        {selectedComplaint.status_label || selectedComplaint.status}
                                    </span>

                                </div>

                            </div>
                        </div>

                        {/* Complaint description and general information */}
                        <div className="card border-0 shadow-sm mb-4"
                            style={{ borderRadius: '12px' }}>
                            <div className="card-body p-4">

                                <h5 className="fw-bold mb-3">
                                    <i className="bi bi-info-circle me-2 text-primary"></i>
                                    Complaint Information
                                </h5>

                                <div className="row g-3">

                                    <div className="col-12">
                                        <p className="small text-secondary mb-1">Description</p>
                                        <p className="mb-0">
                                            {selectedComplaint.description}
                                        </p>
                                    </div>

                                    <div className="col-md-6">
                                        <p className="small text-secondary mb-1">Category</p>
                                        <strong>{selectedComplaint.category}</strong>
                                    </div>

                                    <div className="col-md-6">
                                        <p className="small text-secondary mb-1">Reported By</p>
                                        <strong>
                                            {selectedComplaint.reported_by_username || 'Not available'}
                                        </strong>
                                    </div>

                                    <div className="col-md-6">
                                        <p className="small text-secondary mb-1">Department</p>
                                        <strong>
                                            {selectedComplaint.department_name || 'Not assigned'}
                                        </strong>
                                    </div>

                                </div>

                            </div>
                        </div>

                        {/* Reported location and GPS information */}
                        <div className="card border-0 shadow-sm mb-4"
                            style={{ borderRadius: '12px' }}>
                            <div className="card-body p-4">

                                <h5 className="fw-bold mb-3">
                                    <i className="bi bi-geo-alt me-2 text-danger"></i>
                                    Reported Location
                                </h5>

                                <p className="mb-3">
                                    {selectedComplaint.location || 'Location not provided'}
                                </p>

                                {/* Show GPS coordinates when available */}
                                {selectedComplaint.latitude != null &&
                                    selectedComplaint.longitude != null && (
                                        <div className="rounded p-3 mb-3"
                                            style={{ backgroundColor: '#f1f5f9' }}>

                                            <div className="row g-2">
                                                <div className="col-md-6">
                                                    <small className="text-secondary">Latitude</small>
                                                    <p className="fw-semibold mb-0">
                                                        {selectedComplaint.latitude}
                                                    </p>
                                                </div>

                                                <div className="col-md-6">
                                                    <small className="text-secondary">Longitude</small>
                                                    <p className="fw-semibold mb-0">
                                                        {selectedComplaint.longitude}
                                                    </p>
                                                </div>
                                            </div>

                                        </div>
                                    )}

                                {/* Open the complaint location in Google Maps */}
                                {selectedComplaint.latitude != null &&
                                    selectedComplaint.longitude != null && (
                                        <a
                                            href={`https://www.google.com/maps?q=${selectedComplaint.latitude},${selectedComplaint.longitude}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-outline-primary btn-sm"
                                        >
                                            <i className="bi bi-map me-2"></i>
                                            View Location on Google Maps
                                        </a>
                                    )}

                            </div>
                        </div>

                        {/* Photograph submitted by the citizen */}
                        {selectedComplaint.image && (
                            <div className="card border-0 shadow-sm mb-4"
                                style={{ borderRadius: '12px' }}>
                                <div className="card-body p-4">

                                    <h5 className="fw-bold mb-3">
                                        <i className="bi bi-image me-2 text-primary"></i>
                                        Submitted Photograph
                                    </h5>

                                    <img
                                        src={selectedComplaint.image}
                                        alt="Photograph submitted with this complaint"
                                        className="img-fluid rounded"
                                        style={{
                                            maxWidth: '500px',
                                            maxHeight: '350px',
                                            objectFit: 'contain'
                                        }}
                                    />

                                </div>
                            </div>
                        )}

                        {/* Work progress update section for active assignments */}
                        {selectedAssignment?.status === 'ACTIVE' && (
                            <div className="card border-0 shadow-sm mb-4"
                                style={{
                                    borderRadius: '12px',
                                    borderLeft: '4px solid #0f9d8a'
                                }}>
                                <div className="card-body p-4">

                                    <h5 className="fw-bold mb-2">
                                        <i className="bi bi-tools me-2 text-success"></i>
                                        Work Progress Update
                                    </h5>

                                    <p className="text-secondary small mb-3">
                                        Record the work performed or any challenges encountered.
                                    </p>

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            Progress Note
                                        </label>

                                        <textarea
                                            className="form-control"
                                            rows="3"
                                            value={statusNote}
                                            onChange={(event) => setStatusNote(event.target.value)}
                                            placeholder="Describe the work performed or the issue encountered..."
                                        />

                                        <small className="text-secondary">
                                            Your note will be saved in the complaint status history.
                                        </small>

                                    </div>

                                    {/* Start work when the complaint is assigned */}
                                    {selectedComplaint.status === 'ASSIGNED' && (
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => handleStatusUpdate('IN_PROGRESS')}
                                            disabled={updatingAssignment !== null}
                                        >
                                            <i className="bi bi-play-circle me-2"></i>
                                            {updatingAssignment !== null ? 'Starting Work...' : 'Start Work'}
                                        </button>
                                    )}

                                    {/* Mark the complaint resolved after completing the physical work */}
                                    {selectedComplaint.status === 'IN_PROGRESS' && (
                                        <button
                                            className="btn btn-success"
                                            onClick={() => handleStatusUpdate('RESOLVED')}
                                            disabled={updatingAssignment !== null}
                                        >
                                            <i className="bi bi-check-circle me-2"></i>
                                            {updatingAssignment !== null ? 'Updating...' : 'Mark Resolved'}
                                        </button>
                                    )}

                                </div>
                            </div>
                        )}

                        {/* Complaint status history */}
                        <div className="card border-0 shadow-sm mb-4"
                            style={{ borderRadius: '12px' }}>
                            <div className="card-body p-4">

                                <h5 className="fw-bold mb-3">
                                    <i className="bi bi-clock-history me-2 text-primary"></i>
                                    Complaint Status History
                                </h5>

                                {selectedComplaint.status_history?.length > 0 ? (

                                    <div className="list-group list-group-flush">

                                        {selectedComplaint.status_history.map((history) => (

                                            <div
                                                className="list-group-item px-0 py-3"
                                                key={history.id}
                                            >

                                                <p className="fw-bold mb-1">
                                                    {history.previous_status || 'Initial'}{' '}
                                                    → {history.new_status}
                                                </p>

                                                <p className="small text-secondary mb-1">
                                                    Changed by: {history.changed_by_username}
                                                </p>

                                                <p className="small mb-1">
                                                    Note: {history.note || 'No note provided'}
                                                </p>

                                                <p className="small text-secondary mb-0">
                                                    <i className="bi bi-calendar3 me-2"></i>
                                                    {new Date(history.created_at).toLocaleString()}
                                                </p>

                                            </div>

                                        ))}

                                    </div>

                                ) : (

                                    <p className="text-secondary mb-0">
                                        No status history is available.
                                    </p>

                                )}

                            </div>
                        </div>

                        {/* AI-generated complaint analysis */}
                        <div className="card border-0 shadow-sm mb-4"
                            style={{ borderRadius: '12px' }}>
                            <div className="card-body p-4">

                                <h5 className="fw-bold mb-3">
                                    <i className="bi bi-robot me-2 text-primary"></i>
                                    AI Analysis
                                </h5>

                                {/* Text classification results */}
                                <div className="rounded p-3 mb-3"
                                    style={{ backgroundColor: '#eff6ff' }}>

                                    <h6 className="fw-bold mb-3">
                                        <i className="bi bi-file-text me-2 text-primary"></i>
                                        Text Analysis
                                    </h6>

                                    <p>
                                        <strong>Suggested Category:</strong>{' '}
                                        {selectedComplaint.ai_suggested_category || 'Not available'}
                                    </p>

                                    <p>
                                        <strong>Text Analysis Score:</strong>{' '}
                                        {selectedComplaint.ai_confidence !== null &&
                                            selectedComplaint.ai_confidence !== undefined
                                            ? `${(Number(selectedComplaint.ai_confidence) * 100).toFixed(2)}%`
                                            : 'Not available'}
                                    </p>

                                    <p>
                                        <strong>Suggested Department:</strong>{' '}
                                        {selectedComplaint.ai_suggested_department_name || 'Not available'}
                                    </p>

                                    <p className="small text-secondary mb-0">
                                        {selectedComplaint.ai_analysis_notes ||
                                            'No text analysis explanation is available.'}
                                    </p>

                                </div>

                                {/* Image recognition results */}
                                <div className="rounded p-3"
                                    style={{ backgroundColor: '#f0fdfa' }}>

                                    <h6 className="fw-bold mb-3">
                                        <i className="bi bi-image me-2 text-success"></i>
                                        Image Recognition
                                    </h6>

                                    <p>
                                        <strong>Detected Image Category:</strong>{' '}
                                        {selectedComplaint.ai_image_category || 'Not available'}
                                    </p>

                                    <p>
                                        <strong>Relative Similarity Score:</strong>{' '}
                                        {selectedComplaint.ai_image_confidence !== null &&
                                            selectedComplaint.ai_image_confidence !== undefined
                                            ? `${(Number(selectedComplaint.ai_image_confidence) * 100).toFixed(2)}%`
                                            : 'Not available'}
                                    </p>

                                    {/* Explain the limitations of CLIP similarity scores */}
                                    <div className="alert alert-info py-2">
                                        <small>
                                            This score represents relative similarity between the submitted
                                            photograph and the available category descriptions. It is not a
                                            calibrated probability or a guarantee that the predicted category
                                            is correct.
                                        </small>
                                    </div>

                                    <p className="small mb-0">
                                        <strong>Analysis Explanation:</strong><br />
                                        {selectedComplaint.ai_image_analysis_notes ||
                                            'Image analysis explanation is not available.'}
                                    </p>

                                </div>

                            </div>
                        </div>

                        {/* Return to the previous portal page */}
                        <button
                            className="btn btn-outline-secondary mb-4"
                            onClick={() => {

                                // Clear the selected complaint and assignment.
                                setSelectedComplaint(null)
                                setSelectedAssignment(null)

                                // Return to the previous portal page.
                                setCurrentPage(previousPage)

                                // Clear previous messages and notes.
                                setDetailsError('')
                                setSuccessMessage('')
                                setStatusNote('')
                            }}
                        >
                            <i className="bi bi-arrow-left me-2"></i>
                            Close Details
                        </button>

                    </section>

                )}


                {/* Display the assignment list when My Assignments is selected. */}
                {currentPage === 'assignments' && (
                    <section className="mb-4">

                        {/* Page heading and description */}
                        <div className="mb-4">
                            <h4 className="fw-bold mb-1">My Assigned Tasks</h4>
                            <p className="text-secondary mb-0">
                                View and manage all community tasks assigned to you.
                            </p>
                        </div>

                        {/* Display loading feedback */}
                        {loading && (
                            <p className="text-secondary">
                                Loading your assignments...
                            </p>
                        )}

                        {/* Display backend errors */}
                        {!loading && error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {/* Display an empty state when no assignments exist */}
                        {!loading && !error && assignments.length === 0 && (
                            <div
                                className="card border-0 shadow-sm p-4 text-center"
                                style={{ backgroundColor: '#f1f5f9', borderRadius: '12px' }}
                            >
                                <i className="bi bi-clipboard-x fs-1 text-secondary mb-2"></i>
                                <h5 className="fw-bold">No Assignments Yet</h5>
                                <p className="text-secondary mb-0">
                                    Your assigned community tasks will appear here.
                                </p>
                            </div>
                        )}

                        {/* Display all assignments belonging to the logged-in staff member */}
                        <div className="row g-3">

                            {assignments.map((assignment) => (

                                <div className="col-12 col-lg-6" key={assignment.id}>

                                    {/* Individual assignment card */}
                                    <div
                                        className="card border-0 shadow-sm h-100"
                                        style={{ borderRadius: '12px' }}
                                    >
                                        <div className="card-body p-4">

                                            {/* Assignment title and status badge */}
                                            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">

                                                <h5 className="fw-bold mb-0">
                                                    {assignment.complaint_title}
                                                </h5>

                                                {/* Use a different soft colour for each assignment status */}
                                                <span
                                                    className="badge rounded-pill"
                                                    style={{
                                                        backgroundColor:
                                                            assignment.status === 'ACTIVE' ? '#ccfbf1' :
                                                                assignment.status === 'COMPLETED' ? '#dcfce7' :
                                                                    '#ffe4e6',
                                                        color:
                                                            assignment.status === 'ACTIVE' ? '#0f766e' :
                                                                assignment.status === 'COMPLETED' ? '#166534' :
                                                                    '#be123c'
                                                    }}
                                                >
                                                    {assignment.status.replaceAll('_', ' ')}
                                                </span>

                                            </div>

                                            {/* Assignment identification */}
                                            <p className="mb-2">
                                                <i className="bi bi-hash me-2 text-secondary"></i>
                                                <strong>Assignment ID:</strong> #{assignment.id}
                                            </p>

                                            {/* Responsible department */}
                                            <p className="mb-2">
                                                <i className="bi bi-building me-2 text-secondary"></i>
                                                <strong>Department:</strong>{' '}
                                                {assignment.department_name}
                                            </p>

                                            {/* Assignment deadline */}
                                            <p className="mb-3">
                                                <i className="bi bi-calendar-event me-2 text-secondary"></i>
                                                <strong>Due date:</strong>{' '}
                                                {assignment.due_date || 'Not specified'}
                                            </p>

                                            {/* Open the related complaint and its details */}
                                            <button
                                                className="btn btn-outline-primary"
                                                onClick={() => handleViewComplaint(assignment)}
                                            >
                                                <i className="bi bi-eye me-2"></i>
                                                View Complaint
                                            </button>

                                        </div>
                                    </div>

                                </div>

                            ))}

                        </div>

                    </section>
                )}


                {currentPage === 'notifications' && (
                    <NotificationsPage />
                )}
            </section>
        </main>
    )
}

export default FieldStaffPortal
