
import { useState, useEffect } from 'react'
import api from '../api/axios'

// Separate workspace for authenticated field staff.
function FieldStaffPortal({ user, onLogout }) {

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

    // Track the loading state while complaint details are retrieved.
    const [loadingDetails, setLoadingDetails] = useState(false)

    // Store errors encountered while retrieving complaint details.
    const [detailsError, setDetailsError] = useState('')

    // Store the note entered by field staff when updating complaint progress.
    const [statusNote, setStatusNote] = useState('')
    // Retrieve the full complaint details for a selected assignment.
    const handleViewComplaint = async (assignment) => {

        // Clear any previous complaint details or errors.
        setSelectedComplaint(null)
        setDetailsError('')

        // Display a loading indicator while retrieving the details.
        setLoadingDetails(true)

        try {

            // Request the complaint linked to this assignment.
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
        <main className="container-fluid p-4">

            {/* Portal heading and logout action */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                <div>
                    <h3 className="fw-bold">Field Staff Portal</h3>
                    <p className="text-secondary mb-0">
                        Welcome, {user.username}. Manage your assigned community work.
                    </p>
                </div>

                <button
                    className="btn btn-outline-danger"
                    onClick={onLogout}
                >
                    Logout
                </button>

            </div>


            {/* Assignment statistics */}
            <section className="row g-3 mb-4">

                {/* Total assignments */}
                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                Total Assignments
                            </p>
                            <h3 className="fw-bold mb-0">
                                {loading ? '...' : totalAssignments}
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Active assignments */}
                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                Active Assignments
                            </p>
                            <h3 className="fw-bold mb-0">
                                {loading ? '...' : activeAssignments}
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Completed assignments */}
                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                Completed Assignments
                            </p>
                            <h3 className="fw-bold mb-0">
                                {loading ? '...' : completedAssignments}
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Cancelled assignments */}
                <div className="col-12 col-md-6 col-xl-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-secondary small mb-1">
                                Cancelled Assignments
                            </p>
                            <h3 className="fw-bold mb-0">
                                {loading ? '...' : cancelledAssignments}
                            </h3>
                        </div>
                    </div>
                </div>

            </section>

            {/* List of assignments belonging to the logged-in field staff member */}
            <section className="mb-4">

                <h4 className="fw-bold mb-3">My Assigned Tasks</h4>

                {/* Display a loading message while assignments are retrieved */}
                {loading && (
                    <p className="text-secondary">
                        Loading your assignments...
                    </p>
                )}

                {/* Display an error if assignments could not be retrieved */}
                {!loading && error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {/* Display a message when the staff member has no assignments */}
                {!loading && !error && assignments.length === 0 && (
                    <div className="alert alert-info">
                        You do not have any assignments yet.
                    </div>
                )}

                {/* Display each assignment as an individual card */}
                <div className="row g-3">

                    {assignments.map((assignment) => (

                        <div className="col-12 col-lg-6" key={assignment.id}>

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body">

                                    <div className="d-flex justify-content-between align-items-start gap-2 mb-3">

                                        <h5 className="fw-bold mb-0">
                                            {assignment.complaint_title}
                                        </h5>

                                        <span className="badge bg-primary">
                                            {assignment.status_label || assignment.status}
                                        </span>

                                    </div>

                                    <p className="mb-2">
                                        <strong>Assignment ID:</strong> #{assignment.id}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Department:</strong>{' '}
                                        {assignment.department_name}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Assigned by:</strong>{' '}
                                        {assignment.assigned_by_username}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Due date:</strong>{' '}
                                        {assignment.due_date || 'Not specified'}
                                    </p>

                                    <p className="mb-3">
                                        <strong>Instructions:</strong>{' '}
                                        {assignment.notes || 'No additional instructions.'}
                                    </p>

                                    <button
                                        className="btn btn-outline-primary"
                                        onClick={() => handleViewComplaint(assignment)}
                                    >
                                        View Complaint
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* Display feedback while retrieving complaint details */}
            {loadingDetails && (
                <div className="alert alert-info">
                    Loading complaint details...
                </div>
            )}

            {/* Display an error if complaint details cannot be retrieved */}
            {detailsError && (
                <div className="alert alert-danger">
                    {detailsError}
                </div>
            )}

            {/* Display confirmation after a successful status update */}
            {successMessage && (
                <div className="alert alert-success">
                    {successMessage}
                </div>
            )}

            {/* Display the selected complaint's full information */}
            {selectedComplaint && (

                <section className="card border-0 shadow-sm mt-4">

                    <div className="card-body">

                        <h4 className="fw-bold mb-3">
                            Complaint Details
                        </h4>

                        <h5 className="mb-3">
                            {selectedComplaint.title}
                        </h5>

                        <p>
                            <strong>Complaint ID:</strong>{' '}
                            #{selectedComplaint.id}
                        </p>

                        <p>
                            <strong>Description:</strong>{' '}
                            {selectedComplaint.description}
                        </p>

                        <p>
                            <strong>Category:</strong>{' '}
                            {selectedComplaint.category}
                        </p>

                        <p>
                            <strong>Status:</strong>{' '}
                            {selectedComplaint.status_label || selectedComplaint.status}
                        </p>

                        <p>
                            <strong>Location:</strong>{' '}
                            {selectedComplaint.location || 'Not provided'}
                        </p>

                        {/* Display the photograph submitted by the citizen */}
                        {selectedComplaint.image && (
                            <div className="mb-3">

                                <strong>Submitted Photograph:</strong>

                                <div className="mt-2">

                                    <img
                                        src={selectedComplaint.image}
                                        alt="Photograph submitted with this complaint"
                                        className="img-fluid rounded"
                                        style={{
                                            maxWidth: '400px',
                                            maxHeight: '300px'
                                        }}
                                    />

                                </div>

                            </div>
                        )}

                        <p>
                            <strong>Reported by:</strong>{' '}
                            {selectedComplaint.reported_by_username || 'Not available'}
                        </p>

                        <p>
                            <strong>Department:</strong>{' '}
                            {selectedComplaint.department_name || 'Not assigned'}
                        </p>

                        {/* Allow field staff to record notes about their work */}
                        <hr />

                        <h5 className="fw-bold mb-3">
                            Work Progress Update
                        </h5>

                        <div className="mb-3">

                            <label className="form-label">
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

                        {/* Allow field staff to start work on an assigned complaint */}
                        {selectedComplaint.status === 'ASSIGNED' && (

                            <button
                                className="btn btn-primary"
                                onClick={() => handleStatusUpdate('IN_PROGRESS')}
                                disabled={updatingAssignment !== null}
                            >
                                {updatingAssignment !== null
                                    ? 'Starting Work...'
                                    : 'Start Work'}
                            </button>

                        )}


                        {/* Allow field staff to mark work as resolved */}
                        {selectedComplaint.status === 'IN_PROGRESS' && (

                            <button
                                className="btn btn-success"
                                onClick={() => handleStatusUpdate('RESOLVED')}
                                disabled={updatingAssignment !== null}
                            >
                                {updatingAssignment !== null
                                    ? 'Updating...'
                                    : 'Mark Resolved'}
                            </button>

                        )}



                        {/* Show the history of complaint status changes */}
                        <hr />

                        <h5 className="fw-bold mb-3">
                            Complaint Status History
                        </h5>

                        {selectedComplaint.status_history?.length > 0 ? (

                            <div className="list-group">

                                {selectedComplaint.status_history.map((history) => (

                                    <div
                                        className="list-group-item"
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
                                            {new Date(history.created_at).toLocaleString()}
                                        </p>

                                    </div>

                                ))}

                            </div>

                        ) : (

                            <p className="text-secondary">
                                No status history is available.
                            </p>

                        )}

                        {/* Display AI-generated complaint analysis */}
                        <hr />

                        <h5 className="fw-bold mb-3">
                            AI Analysis
                        </h5>

                        <p>
                            <strong>AI Suggested Category:</strong>{' '}
                            {selectedComplaint.ai_suggested_category || 'Not available'}
                        </p>

                        <p>
                            <strong>AI Confidence:</strong>{' '}
                            {selectedComplaint.ai_confidence !== null &&
                                selectedComplaint.ai_confidence !== undefined
                                ? `${(selectedComplaint.ai_confidence * 100).toFixed(2)}%`
                                : 'Not available'}
                        </p>

                        <p>
                            <strong>AI Suggested Department:</strong>{' '}
                            {selectedComplaint.ai_suggested_department || 'Not available'}
                        </p>

                        <p>
                            <strong>Image Category:</strong>{' '}
                            {selectedComplaint.ai_image_category || 'Not available'}
                        </p>

                        <p>
                            <strong>Image Confidence:</strong>{' '}
                            {selectedComplaint.ai_image_confidence !== null &&
                                selectedComplaint.ai_image_confidence !== undefined
                                ? `${(selectedComplaint.ai_image_confidence * 100).toFixed(2)}%`
                                : 'Not available'}
                        </p>

                        <p className="mb-0">
                            <strong>AI Analysis Notes:</strong>{' '}
                            {selectedComplaint.ai_analysis_notes || 'No analysis notes available.'}
                        </p>                        {/* Allow field staff to close the complaint details panel */}
                        <button
                            className="btn btn-outline-secondary mt-3"
                            onClick={() => {
                                // Clear the selected complaint.
                                setSelectedComplaint(null)

                                // Clear any previous errors or success messages.
                                setDetailsError('')
                                setSuccessMessage('')
                                setStatusNote('')
                            }}
                        >
                            Close Details
                        </button>



                    </div>

                </section>

            )}


        </main>
    )
}

export default FieldStaffPortal
