
// Import React state and effect hooks.
import { useState, useEffect } from 'react'

// Import the shared Axios client.
import api from '../api/axios'


// Displays assignment records retrieved from the Django backend.
function AssignmentsPage() {

    // Store assignment records returned by Django.
    const [assignments, setAssignments] = useState([])

    // Track whether assignments are being loaded.
    const [loading, setLoading] = useState(true)

    // Store an error if the API request fails.
    const [error, setError] = useState('')

    // Store complaints that are eligible for assignment.
    const [availableComplaints, setAvailableComplaints] = useState([])

    // Store active departments retrieved from Django.
    const [departments, setDepartments] = useState([])

    // Store active field staff members.
    const [fieldStaff, setFieldStaff] = useState([])

    // Store the selected complaint, department and staff member.
    const [selectedComplaint, setSelectedComplaint] = useState('')
    const [selectedDepartment, setSelectedDepartment] = useState('')
    const [selectedStaff, setSelectedStaff] = useState('')

    // Store optional assignment information.
    const [dueDate, setDueDate] = useState('')
    const [notes, setNotes] = useState('')

    // Control whether the create assignment form is visible.
    const [showForm, setShowForm] = useState(false)

    // Track assignment submission progress.
    const [creatingAssignment, setCreatingAssignment] = useState(false)

    // Store success and error messages.
    const [formMessage, setFormMessage] = useState('')
    const [formError, setFormError] = useState('')

    // Retrieve assignments and supporting data when the page loads.
    useEffect(() => {

        // Fetch all four resources from the backend.
        Promise.all([
            api.get('/assignments/'),
            api.get('/complaints/'),
            api.get('/departments/'),
            api.get('/users/')
        ])
            .then(([assignmentResponse, complaintResponse, departmentResponse, userResponse]) => {

                // Store existing assignment records.
                setAssignments(assignmentResponse.data)

                // Identify complaints that already have active assignments.
                const activelyAssignedComplaintIds = assignmentResponse.data
                    .filter((assignment) => assignment.status === 'ACTIVE')
                    .map((assignment) => assignment.complaint)

                // Keep only complaints awaiting assignment with no active assignment.
                setAvailableComplaints(
                    complaintResponse.data.filter(
                        (complaint) =>
                            complaint.status === 'UNDER_REVIEW' &&
                            !activelyAssignedComplaintIds.includes(complaint.id)
                    )
                )

                // Keep only active departments.
                setDepartments(
                    departmentResponse.data.filter(
                        (department) => department.is_active
                    )
                )

                // Keep only active field staff.
                setFieldStaff(
                    userResponse.data.filter(
                        (user) => user.role === 'FIELD_STAFF' && user.is_active
                    )
                )

            })
            .catch((err) => {

                // Display an appropriate error message.
                setError(
                    err.response?.data?.detail ||
                    'Unable to load assignment information.'
                )

            })
            .finally(() => {

                // Stop displaying the loading message.
                setLoading(false)

            })

    }, [])

    // Calculate assignment statistics.
    const totalAssignments = assignments.length

    const activeAssignments = assignments.filter(
        (assignment) => assignment.status === 'ACTIVE'
    ).length

    const completedAssignments = assignments.filter(
        (assignment) => assignment.status === 'COMPLETED'
    ).length

    const cancelledAssignments = assignments.filter(
        (assignment) => assignment.status === 'CANCELLED'
    ).length

    // Submit a new assignment to the Django backend.
    const handleCreateAssignment = async () => {

        // Clear previous messages.
        setFormMessage('')
        setFormError('')

        // Check that all required fields have been selected.
        if (!selectedComplaint || !selectedDepartment || !selectedStaff) {
            setFormError('Please select a complaint, department and field staff member.')
            return
        }

        // Prevent multiple submissions.
        setCreatingAssignment(true)

        try {

            // Send the assignment information to Django.
            const response = await api.post('/assignments/create/', {
                complaint: Number(selectedComplaint),
                department: Number(selectedDepartment),
                assigned_to: Number(selectedStaff),
                due_date: dueDate || null,
                notes: notes
            })

            // Add the newly created assignment to the displayed records.
            setAssignments((previousAssignments) => [
                response.data,
                ...previousAssignments
            ])

            // Display a success message.
            setFormMessage('Assignment created successfully.')

            // Remove the assigned complaint from the available complaints.
            setAvailableComplaints((previousComplaints) =>
                previousComplaints.filter(
                    (complaint) => complaint.id !== Number(selectedComplaint)
                )
            )

            // Clear the form fields.
            setSelectedComplaint('')
            setSelectedDepartment('')
            setSelectedStaff('')
            setDueDate('')
            setNotes('')

        } catch (err) {

            // Display the error returned by Django.
            setFormError(
                err.response?.data?.detail || 'Unable to create assignment.'
            )

        } finally {

            // Allow another submission.
            setCreatingAssignment(false)

        }
    }


    // Find the selected complaint.
    const selectedComplaintData = availableComplaints.find(
        (complaint) => complaint.id === Number(selectedComplaint)
    )

    // Show only departments matching the selected complaint category.
    const matchingDepartments = selectedComplaintData
        ? departments.filter(
            (department) =>
                department.department_type === selectedComplaintData.category
        )
        : []

    return (
        <main className="container-fluid p-4">

            {/* Page heading and create assignment action */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                <div>
                    <h3 className="fw-bold">Assignment Management</h3>
                    <p className="text-secondary mb-0">
                        Monitor complaint assignments and coordinate field staff.
                    </p>
                </div>

                {/* Open the assignment creation form */}
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? 'Close Form' : '+ Create Assignment'}
                </button>

            </div>

            {/* Assignment statistics */}
            <section className="row g-3 mb-4">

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

            {/* Create assignment form */}
            {showForm && (
                <section className="card border-0 shadow-sm mb-4">
                    <div className="card-body p-4">

                        <h5 className="fw-bold mb-3">Create New Assignment</h5>

                        <p className="text-secondary">
                            Assign an eligible complaint to a field staff member.
                        </p>

                        {/* Complaint selection */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Select Complaint
                            </label>

                            <select
                                className="form-select"
                                value={selectedComplaint}
                                onChange={(e) => {
                                    setSelectedComplaint(e.target.value)
                                    setSelectedDepartment('')
                                }}
                            >
                                <option value="">Choose a complaint</option>

                                {availableComplaints.map((complaint) => (
                                    <option key={complaint.id} value={complaint.id}>
                                        #{complaint.id} - {complaint.title} ({complaint.category})
                                    </option>
                                ))}

                            </select>

                            {availableComplaints.length === 0 && (
                                <small className="text-secondary">
                                    No complaints are currently eligible for assignment.
                                </small>
                            )}

                        </div>

                        {/* Department selection */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Assigning Department
                            </label>

                            <select
                                className="form-select"
                                value={selectedDepartment}
                                onChange={(e) => setSelectedDepartment(e.target.value)}
                                disabled={!selectedComplaint}
                            >
                                <option value="">Choose a department</option>

                                {matchingDepartments.map((department) => (
                                    <option key={department.id} value={department.id}>
                                        {department.name}
                                    </option>
                                ))}

                            </select>

                            {!selectedComplaint && (
                                <small className="text-secondary">
                                    Select a complaint first.
                                </small>
                            )}

                        </div>

                        {/* Field staff selection */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Assign to Field Staff
                            </label>

                            <select
                                className="form-select"
                                value={selectedStaff}
                                onChange={(e) => setSelectedStaff(e.target.value)}
                            >
                                <option value="">Choose a field staff member</option>

                                {fieldStaff.map((staff) => (
                                    <option key={staff.id} value={staff.id}>
                                        {staff.first_name || staff.username}
                                        {staff.last_name ? ` ${staff.last_name}` : ''}
                                        {' '}(@{staff.username})
                                    </option>
                                ))}

                            </select>

                            {fieldStaff.length === 0 && (
                                <small className="text-secondary">
                                    No active field staff members are available.
                                </small>
                            )}

                        </div>

                        {/* Assignment due date */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Due Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                            />

                            <small className="text-secondary">
                                Optional: Set the expected completion date.
                            </small>

                        </div>

                        {/* Additional assignment notes */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Assignment Notes
                            </label>

                            <textarea
                                className="form-control"
                                rows="3"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Provide instructions or additional information for the field staff..."
                            />

                            <small className="text-secondary">
                                Optional: Include instructions for the assigned field staff member.
                            </small>

                        </div>

                        {/* Assignment form actions */}
                        <div className="d-flex gap-2">

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleCreateAssignment}
                                disabled={creatingAssignment}
                            >
                                {creatingAssignment ? 'Creating Assignment...' : 'Create Assignment'}
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>

                        </div>

                        {/* Assignment submission feedback */}
                        {formMessage && (
                            <div className="alert alert-success mt-3" role="alert">
                                {formMessage}
                            </div>
                        )}

                        {formError && (
                            <div className="alert alert-danger mt-3" role="alert">
                                {formError}
                            </div>
                        )}

                    </div>
                </section>
            )}

            {/* Assignment records */}
            <section className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    <h5 className="fw-bold mb-3">All Assignments</h5>

                    {/* Loading state */}
                    {loading && (
                        <p className="text-secondary">
                            Loading assignments...
                        </p>
                    )}

                    {/* Error state */}
                    {!loading && error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    {/* Empty state */}
                    {!loading && !error && assignments.length === 0 && (
                        <p className="text-secondary">
                            No assignments have been created yet.
                        </p>
                    )}

                    {/* Assignment table */}
                    {!loading && !error && assignments.length > 0 && (
                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Complaint</th>
                                        <th>Department</th>
                                        <th>Assigned To</th>
                                        <th>Assigned By</th>
                                        <th>Due Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {assignments.map((assignment) => (
                                        <tr key={assignment.id}>

                                            <td>{assignment.id}</td>

                                            <td>
                                                {assignment.complaint_title}
                                            </td>

                                            <td>
                                                {assignment.department_name}
                                            </td>

                                            <td>
                                                {assignment.assigned_to_username}
                                            </td>

                                            <td>
                                                {assignment.assigned_by_username}
                                            </td>

                                            <td>
                                                {assignment.due_date
                                                    ? new Date(
                                                        `${assignment.due_date}T00:00:00`
                                                    ).toLocaleDateString()
                                                    : 'Not specified'}
                                            </td>

                                            <td>
                                                {/* Display the assignment status using its matching colour. */}
                                                <span className={`status-badge status-${assignment.status.toLowerCase()}`}>
                                                    {assignment.status_label || assignment.status}
                                                </span>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>
            </section>

        </main>
    )
}

// Export the component for use in App.jsx.
export default AssignmentsPage
