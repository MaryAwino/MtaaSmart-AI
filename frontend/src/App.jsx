import BackendDashboard from './components/BackendDashboard'

// Import React state and effect hooks for managing authentication.
import { useState, useEffect } from 'react'

// Import the existing application styles.
import './App.css'

// Import the administrator login component.
import Login from './components/Login'

// Import the shared Axios client for backend requests.
import api from './api/axios'

// Import the assignment management page.
import AssignmentsPage from './components/AssignmentsPage'

// Import the Departments page component for displaying department records.
import DepartmentsPage from './components/DepartmentsPage'

// Import the Field Staff page component for displaying field staff records.
import FieldStaffPage from './components/FieldStaffPage'

// Import the Notifications page component for displaying user notifications.
import NotificationsPage from './components/NotificationsPage'

// Import the Users page component for displaying registered user accounts.
import UsersPage from './components/UsersPage'

// Import the administrator Reports dashboard.
import ReportsPage from './components/ReportsPage'

// Import the administrator community hotspot analysis page.
import HotspotAnalysisPage from './components/HotspotAnalysisPage'

// Import the citizen portal for complaint submission and tracking.
import CitizenPortal from './components/CitizenPortal'

// Import the separate portal for authenticated field staff.
import FieldStaffPortal from './components/FieldStaffPortal'

import CitizenRegistration from './components/CitizenRegistration'

// Sidebar provides navigation between the administrator's application pages.
function Sidebar({ currentPage, onNavigate }) {
  return (
    <aside className="sidebar d-flex flex-column p-3 text-white">

      {/* Application branding with the official MtaaSmart AI logo. */}
      <div className="brand d-flex align-items-center gap-2 mb-5">
        <img
          src="/mtaasmart-logo.png"
          alt="MtaaSmart AI Logo"
          className="brand-logo"
        />

        <div>
          <h5 className="mb-0 fw-bold">MtaaSmart</h5>
          <small className="brand-subtitle">COMMUNITY PORTAL</small>
        </div>
      </div>

      {/* Main navigation links */}
      <div className="mb-4">
        <p className="sidebar-label">MAIN MENU</p>

        <nav className="nav flex-column gap-2">

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigate('dashboard')}
          >
            ▦ Dashboard
          </button>

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'complaints' ? 'active' : ''}`}
            onClick={() => onNavigate('complaints')}
          >
            ▤ Complaints
          </button>

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'assignments' ? 'active' : ''}`}
            onClick={() => onNavigate('assignments')}
          >
            ☷ Assignments
          </button>

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'departments' ? 'active' : ''}`}
            onClick={() => onNavigate('departments')}
          >
            ▥ Departments
          </button>

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'staff' ? 'active' : ''}`}
            onClick={() => onNavigate('staff')}
          >
            ♙ Field Staff
          </button>

        </nav>
      </div>

      {/* Additional administration features */}
      <div className="mb-4">
        <p className="sidebar-label">MANAGEMENT</p>

        <nav className="nav flex-column gap-2">

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'notifications' ? 'active' : ''}`}
            onClick={() => onNavigate('notifications')}
          >
            ♧ Notifications
          </button>

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'users' ? 'active' : ''}`}
            onClick={() => onNavigate('users')}
          >
            ♙ Users
          </button>

          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'reports' ? 'active' : ''}`}
            onClick={() => onNavigate('reports')}
          >
            ▥ Reports
          </button>

          {/* Navigate to the community hotspot analysis page. */}
          <button
            type="button"
            className={`nav-link text-start ${currentPage === 'hotspots' ? 'active' : ''}`}
            onClick={() => onNavigate('hotspots')}
          >
            ◎ Hotspot Analysis
          </button>

        </nav>
      </div>

      {/* Administrator profile stays at the bottom of the sidebar. */}
      <div className="mt-auto pt-3 border-top border-secondary">
        <div className="d-flex align-items-center gap-2">
          <div className="avatar">A</div>
          <div>
            <strong className="d-block small">Administrator</strong>
            <small className="text-white-50">System Admin</small>
          </div>
        </div>
      </div>

    </aside>
  )
}


// Topbar displays the current page and quick-access actions.
function Topbar({ onLogout }) {
  return (
    <header className="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center">
      <div>
        <small className="text-secondary">Workspace / Dashboard</small>
        <h4 className="mb-0 mt-1 fw-bold">Dashboard</h4>
      </div>

      <div className="d-flex align-items-center gap-3">
        <button
          type="button"
          className="btn btn-light border"
          aria-label="Notifications"
        >
          ♧
        </button>

        {/* Allow the administrator to end the current session. */}
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={onLogout}
        >
          Logout
        </button>
        <div className="avatar topbar-avatar">A</div>
      </div>
    </header>
  )
}

// Reusable component for displaying one dashboard statistic.
// Props allow the same card structure to display different information.
function StatCard({ title, value, description, icon }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-secondary small">{title}</span>
          <span className="stat-icon">{icon}</span>
        </div>

        <h3 className="fw-bold mt-3 mb-1">{value}</h3>
        <p className="text-secondary small mb-0">{description}</p>
      </div>
    </div>
  )
}


// Dashboard presents live complaint statistics and recent reports.
function Dashboard() {

  // Store the complaint records retrieved from the Django backend.
  const [complaints, setComplaints] = useState([])

  // Track whether complaint records are still being loaded.
  const [loading, setLoading] = useState(true)

  // Store an error message if the backend request fails.
  const [error, setError] = useState('')

  // Fetch complaints when the dashboard first loads.
  useEffect(() => {

    // Request complaint records from the authenticated Django API.
    api.get('/complaints/')
      .then((response) => {

        // Save the returned complaint records in React state.
        setComplaints(response.data)
      })
      .catch((err) => {

        // Display an appropriate error if the request fails.
        setError(
          err.response?.data?.detail ||
          'Unable to load complaint records.'
        )
      })
      .finally(() => {

        // Stop displaying the loading state after the request finishes.
        setLoading(false)
      })

  }, [])

  // Calculate the number of complaints in each status.
  const totalComplaints = complaints.length

  const pendingComplaints = complaints.filter(
    (complaint) => complaint.status === 'SUBMITTED' ||
      complaint.status === 'UNDER_REVIEW'
  ).length

  const inProgressComplaints = complaints.filter(
    (complaint) => complaint.status === 'IN_PROGRESS'
  ).length

  // Count both RESOLVED and CLOSED as completed complaints.
  const resolvedComplaints = complaints.filter(
    (complaint) => complaint.status === 'RESOLVED' ||
      complaint.status === 'CLOSED'
  ).length

  // Render the administrator dashboard.
  return (
    <main className="container-fluid p-4">

      {/* Welcome message and administrator role indicator. */}
      <section className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold mb-2">Welcome to MtaaSmart AI</h3>
          <p className="text-secondary mb-0">
            Monitor community reports, coordinate responses and improve
            service delivery.
          </p>
        </div>

        <span className="badge admin-badge rounded-pill px-3 py-2">
          Administrator
        </span>
      </section>

      {/* Display complaint statistics using reusable StatCard components. */}
      <section className="row g-3 mb-4">

        <div className="col-12 col-md-6 col-xl-3">
          <StatCard
            title="Total Complaints"
            value={loading ? '...' : totalComplaints}
            description="All reported complaints"
            icon="▤"
          />
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <StatCard
            title="Pending Review"
            value={loading ? '...' : pendingComplaints}
            description="Awaiting review"
            icon="◷"
          />
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <StatCard
            title="In Progress"
            value={loading ? '...' : inProgressComplaints}
            description="Currently being addressed"
            icon="⚙"
          />
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <StatCard
            title="Resolved"
            value={loading ? '...' : resolvedComplaints}
            description="Resolved or closed complaints"
            icon="✓"
          />
        </div>

      </section>

      {/* Recent complaints section displays actual backend records. */}
      <section className="card border-0 shadow-sm" id="complaints">
        <div className="card-body p-4">

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h5 className="fw-bold mb-1">Recent Complaints</h5>
              <p className="text-secondary small mb-0">
                Review and manage community reports.
              </p>
            </div>

            <button type="button" className="btn btn-outline-secondary btn-sm">
              View all complaints
            </button>
          </div>

          {/* Display a loading message while fetching complaints. */}
          {loading && (
            <p className="text-secondary text-center py-4">
              Loading complaint records...
            </p>
          )}

          {/* Display an error if the backend request fails. */}
          {!loading && error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {/* Display a message when there are no complaint records. */}
          {!loading && !error && complaints.length === 0 && (
            <div className="text-center py-5">
              <div className="empty-icon mx-auto mb-3">▤</div>
              <h6 className="fw-bold">No complaint records found</h6>
              <p className="text-secondary small mb-0">
                Submitted community complaints will appear here.
              </p>
            </div>
          )}

          {/* Display the actual complaints in a responsive table. */}
          {!loading && !error && complaints.length > 0 && (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Complaint</th>
                    <th>Category</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Date Reported</th>
                  </tr>
                </thead>

                <tbody>
                  {complaints.slice(0, 5).map((complaint) => (
                    <tr key={complaint.id}>
                      <td>
                        <span className="fw-semibold">
                          {complaint.title}
                        </span>
                      </td>

                      <td>{complaint.category}</td>

                      <td>
                        {complaint.department_name || 'Not assigned'}
                      </td>

                      <td>
                        {/* Display the complaint status using its matching colour. */}
                        <span className={`status-badge status-${complaint.status.toLowerCase().replaceAll('_', '-')}`}>
                          {complaint.status_label || complaint.status}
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
      </section>

      {/* Application identification footer. */}
      <footer className="text-center text-secondary small mt-4">
        MtaaSmart AI · Community Reporting and Resolution System
      </footer>

    </main>
  )
}


// ComplaintsPage displays all community complaints retrieved from Django.
function ComplaintsPage() {

  // Store all complaint records returned by the backend.
  const [complaints, setComplaints] = useState([])

  // Track whether complaint records are being loaded.
  const [loading, setLoading] = useState(true)

  // Store an error message if the API request fails.
  const [error, setError] = useState('')

  // Store the text entered into the complaint search field.
  const [searchTerm, setSearchTerm] = useState('')

  // Store the selected complaint category filter.
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  // Store the selected complaint status filter.
  const [selectedStatus, setSelectedStatus] = useState('ALL')

  // Store the complaint currently selected for detailed inspection.
  const [selectedComplaint, setSelectedComplaint] = useState(null)

  // Store the status selected for the complaint update.
  const [newStatus, setNewStatus] = useState('')

  // Store the administrator's explanation for the status change.
  const [statusNote, setStatusNote] = useState('')

  // Track whether a status update request is in progress.
  const [updatingStatus, setUpdatingStatus] = useState(false)

  // Store a separate administrator follow-up note.
  const [adminNote, setAdminNote] = useState('')

  // Track whether the administrator note is being saved.
  const [savingAdminNote, setSavingAdminNote] = useState(false)

  // Store administrator note success and error messages.
  const [adminNoteMessage, setAdminNoteMessage] = useState('')
  const [adminNoteError, setAdminNoteError] = useState('')

  // Store success or error messages from status updates.
  const [statusUpdateMessage, setStatusUpdateMessage] = useState('')
  const [statusUpdateError, setStatusUpdateError] = useState('')

  // Define the status transitions permitted by the Django backend.
  // These options are used to guide the administrator when updating complaints.
  const allowedTransitions = {
    SUBMITTED: ['UNDER_REVIEW', 'REJECTED'],
    UNDER_REVIEW: ['ASSIGNED', 'REJECTED'],
    ASSIGNED: ['IN_PROGRESS'],
    IN_PROGRESS: ['RESOLVED'],
    RESOLVED: ['CLOSED', 'REOPENED'],
    CLOSED: ['REOPENED'],
    REJECTED: ['REOPENED'],
    REOPENED: ['UNDER_REVIEW', 'REJECTED'],
  }

  // Get the statuses permitted from the currently selected complaint status.
  const availableStatuses = selectedComplaint
    ? allowedTransitions[selectedComplaint.status] || []
    : []

  // Fetch all complaints when this page is first opened.
  useEffect(() => {

    api.get('/complaints/')
      .then((response) => {

        // Save the complaint records in React state.
        setComplaints(response.data)
      })
      .catch((err) => {

        // Display the error returned by Django, if available.
        setError(
          err.response?.data?.detail ||
          'Unable to load complaints.'
        )
      })
      .finally(() => {

        // Stop showing the loading message.
        setLoading(false)
      })

  }, [])

  // Send a status update request to the Django backend.
  async function handleStatusUpdate() {

    // Make sure a complaint and a new status have been selected.
    if (!selectedComplaint || !newStatus) {
      setStatusUpdateError('Please select a new status.')
      return
    }

    // Clear previous messages before starting another update.
    setStatusUpdateMessage('')
    setStatusUpdateError('')

    // Indicate that the update request is being processed.
    setUpdatingStatus(true)

    try {

      // Send the new status and administrator's note to Django.
      const response = await api.patch(
        `/complaints/${selectedComplaint.id}/status/`,
        {
          status: newStatus,
          note: statusNote,
        }
      )

      // Replace the selected complaint with the updated API response.
      setSelectedComplaint(response.data)

      // Update the same complaint in the main complaints list.
      setComplaints((previousComplaints) =>
        previousComplaints.map((complaint) =>
          complaint.id === response.data.id
            ? response.data
            : complaint
        )
      )

      // Clear the form after a successful update.
      setNewStatus('')
      setStatusNote('')

      // Inform the administrator that the update succeeded.
      setStatusUpdateMessage('Complaint status updated successfully.')

    } catch (err) {

      // Display the error returned by Django, if available.
      setStatusUpdateError(
        err.response?.data?.detail ||
        'Unable to update complaint status.'
      )

    } finally {

      // Allow another update attempt after the request finishes.
      setUpdatingStatus(false)
    }
  }


  // Save an administrator follow-up note without changing complaint status.
  async function handleAdminNoteSubmit() {

    // Ensure a complaint is selected and the note is not empty.
    if (!selectedComplaint || !adminNote.trim()) {
      setAdminNoteError('Please enter an administrator note.')
      return
    }

    // Clear previous messages and start saving.
    setAdminNoteMessage('')
    setAdminNoteError('')
    setSavingAdminNote(true)

    try {
      // Send the note to the administrator-only backend endpoint.
      const response = await api.post(
        `/complaints/${selectedComplaint.id}/note/`,
        {
          note: adminNote.trim(),
        }
      )

      // Refresh the selected complaint with its updated history.
      setSelectedComplaint(response.data)

      // Update the complaint in the admin complaints list.
      setComplaints((previousComplaints) =>
        previousComplaints.map((complaint) =>
          complaint.id === response.data.id
            ? response.data
            : complaint
        )
      )

      // Clear the note field and show confirmation.
      setAdminNote('')
      setAdminNoteMessage('Administrator note added successfully.')

    } catch (err) {
      // Display the error returned by the backend, if available.
      setAdminNoteError(
        err.response?.data?.detail ||
        'Unable to save administrator note.'
      )

    } finally {
      // Stop the saving indicator.
      setSavingAdminNote(false)
    }
  }


  // Filter complaints using the search text, category and status.
  const filteredComplaints = complaints.filter((complaint) => {

    // Convert the search text to lowercase for case-insensitive matching.
    const search = searchTerm.toLowerCase()

    // Check whether the title or reporting username matches the search.
    const matchesSearch =
      complaint.title.toLowerCase().includes(search) ||
      (complaint.reported_by_username || '').toLowerCase().includes(search)

    // Check whether the complaint matches the selected category.
    const matchesCategory =
      selectedCategory === 'ALL' ||
      complaint.category === selectedCategory

    // Check whether the complaint matches the selected status.
    const matchesStatus =
      selectedStatus === 'ALL' ||
      complaint.status === selectedStatus

    // Display a complaint only when all three conditions are satisfied.
    return matchesSearch && matchesCategory && matchesStatus
  })


  return (
    <main className="container-fluid p-4">

      {/* Page heading */}
      <div className="mb-4">
        <h3 className="fw-bold">Complaint Management</h3>
        <p className="text-secondary">
          View and monitor all community complaints.
        </p>
      </div>

      {/* Display the number of complaint records. */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <p className="text-secondary small mb-1">
            Total complaint records
          </p>
          <h3 className="fw-bold mb-0">
            {loading ? '...' : complaints.length}
          </h3>
        </div>
      </div>

      {/* Complaints table */}
      <section className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">All Complaints</h5>


          {/* Search and filter controls */}
          <div className="row g-3 mb-4">

            {/* Search by complaint title or reporting username. */}
            <div className="col-12 col-lg-4">
              <label className="form-label fw-semibold">
                Search Complaints
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Search title or username..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            {/* Filter complaints by category. */}
            <div className="col-12 col-md-6 col-lg-4">
              <label className="form-label fw-semibold">
                Filter by Category
              </label>

              <select
                className="form-select"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                <option value="ALL">All Categories</option>
                <option value="WATER">Water</option>
                <option value="DRAINAGE">Drainage</option>
                <option value="ROADS">Roads</option>
                <option value="WASTE">Waste</option>
                <option value="HEALTH">Health</option>
                <option value="LIGHTING">Lighting</option>
                <option value="ENV">Environment</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            {/* Filter complaints by status. */}
            <div className="col-12 col-md-6 col-lg-4">
              <label className="form-label fw-semibold">
                Filter by Status
              </label>

              <select
                className="form-select"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
              >
                <option value="ALL">All Statuses</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="ASSIGNED">Assigned</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
                <option value="REOPENED">Reopened</option>
              </select>
            </div>

          </div>


          {/* Loading message */}
          {loading && (
            <p className="text-secondary">
              Loading complaints...
            </p>
          )}

          {/* Error message */}
          {!loading && error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && complaints.length === 0 && (
            <p className="text-secondary">
              No complaints have been submitted yet.
            </p>
          )}

          {/* Display complaints returned by the API. */}
          {!loading && !error && complaints.length > 0 && (
            <div className="table-responsive">
              <table className="table table-hover align-middle">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Complaint</th>
                    <th>Category</th>
                    <th>Reported By</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Date Reported</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredComplaints.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center text-secondary py-4">
                        No complaints match your search or selected filters.
                      </td>
                    </tr>
                  )}

                  {filteredComplaints.map((complaint) => (
                    // Keep your existing table row code here.
                    <tr key={complaint.id}>

                      <td>{complaint.id}</td>

                      <td>
                        <button
                          type="button"
                          className="btn btn-link text-decoration-none fw-semibold p-0 text-start"
                          onClick={() => {
                            setSelectedComplaint(complaint)
                            setNewStatus('')
                            setStatusNote('')
                            setStatusUpdateMessage('')
                            setStatusUpdateError('')
                          }}
                        >
                          {complaint.title}
                        </button>
                      </td>

                      <td>{complaint.category}</td>

                      <td>
                        {complaint.reported_by_username || 'Unknown'}
                      </td>

                      <td>
                        {complaint.department_name || 'Not assigned'}
                      </td>

                      <td>
                        {/* Display the complaint status using its matching colour. */}
                        <span className={`status-badge status-${complaint.status.toLowerCase().replaceAll('_', '-')}`}>
                          {complaint.status_label || complaint.status}
                        </span>
                      </td>

                      <td>
                        {new Date(
                          complaint.created_at
                        ).toLocaleDateString()}
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}


          {/* Display details when an administrator selects a complaint. */}
          {selectedComplaint && (
            <>
              <section className="card border mt-4">
                <div className="card-body p-4">

                  {/* Details heading and close button. */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h5 className="fw-bold mb-1">
                        Complaint Details
                      </h5>
                      <p className="text-secondary small mb-0">
                        Complaint #{selectedComplaint.id}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => {
                        setSelectedComplaint(null)
                        setNewStatus('')
                        setStatusNote('')
                        setStatusUpdateMessage('')
                        setStatusUpdateError('')
                      }}
                    >
                      Close Details
                    </button>
                  </div>

                  {/* Complaint title and description. */}
                  <div className="mb-4">
                    <h6 className="fw-bold">
                      {selectedComplaint.title}
                    </h6>

                    <p className="text-secondary mb-0">
                      {selectedComplaint.description || 'No description available.'}
                    </p>
                  </div>

                  {/* General complaint information. */}
                  <div className="row g-3 mb-4">

                    <div className="col-md-6">
                      <small className="text-secondary">Category</small>
                      <p className="fw-semibold mb-0">
                        {selectedComplaint.category}
                      </p>
                    </div>

                    <div className="col-md-6">
                      {/* Display the current complaint status with its matching colour. */}
                      <span className={`status-badge status-${selectedComplaint.status.toLowerCase().replaceAll('_', '-')}`}>
                        {selectedComplaint.status_label || selectedComplaint.status}
                      </span> <small className="text-secondary">Status</small>

                    </div>

                    <div className="col-md-6">
                      <small className="text-secondary">Reported By</small>
                      <p className="fw-semibold mb-0">
                        {selectedComplaint.reported_by_username || 'Unknown'}
                      </p>
                    </div>

                    <div className="col-md-6">
                      <small className="text-secondary">Department</small>
                      <p className="fw-semibold mb-0">
                        {selectedComplaint.department_name || 'Not assigned'}
                      </p>
                    </div>


                    <div className="col-md-6">
                      <small className="text-secondary">Location</small>

                      <p className="fw-semibold mb-2">
                        {selectedComplaint.location || 'Not provided'}
                      </p>

                      {/* Display GPS coordinates when available. */}
                      {selectedComplaint.latitude !== null &&
                        selectedComplaint.latitude !== undefined &&
                        selectedComplaint.latitude !== '' &&
                        selectedComplaint.longitude !== null &&
                        selectedComplaint.longitude !== undefined &&
                        selectedComplaint.longitude !== '' ? (

                        <div className="mt-2">

                          <small className="text-secondary">
                            GPS Coordinates
                          </small>

                          <p className="mb-1">
                            <strong>Latitude:</strong>{' '}
                            {selectedComplaint.latitude}
                          </p>

                          <p className="mb-2">
                            <strong>Longitude:</strong>{' '}
                            {selectedComplaint.longitude}
                          </p>

                          {/* Open the complaint location in Google Maps. */}
                          <a
                            href={`https://www.google.com/maps?q=${selectedComplaint.latitude},${selectedComplaint.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-primary"
                          >
                            View on Google Maps
                          </a>

                        </div>

                      ) : (
                        <small className="text-secondary">
                          GPS coordinates not available.
                        </small>
                      )}
                    </div>


                    <div className="col-md-6">
                      <small className="text-secondary">Date Reported</small>
                      <p className="fw-semibold mb-0">
                        {new Date(selectedComplaint.created_at).toLocaleString()}
                      </p>
                    </div>

                  </div>

                  {/* Allow the administrator to update the complaint status. */}
                  <div className="border-top pt-4 mt-4">

                    <h6 className="fw-bold mb-3">
                      Update Complaint Status
                    </h6>

                    {/* Display a successful update message. */}
                    {statusUpdateMessage && (
                      <div className="alert alert-success">
                        {statusUpdateMessage}
                      </div>
                    )}

                    {/* Display an error if Django rejects the update. */}
                    {statusUpdateError && (
                      <div className="alert alert-danger">
                        {statusUpdateError}
                      </div>
                    )}

                    {/* Select the new complaint status. */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        New Status
                      </label>

                      <select
                        className="form-select"
                        value={newStatus}
                        onChange={(event) => {
                          setNewStatus(event.target.value)
                          setStatusUpdateMessage('')
                          setStatusUpdateError('')
                        }}
                      >
                        {/* Show a placeholder before a status is selected. */}
                        <option value="">Select an allowed status</option>

                        {/* Display only statuses permitted by the complaint workflow. */}
                        {availableStatuses.map((status) => (
                          <option key={status} value={status}>
                            {status.replaceAll('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Enter an explanation for the status change. */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        Administrator Note
                      </label>

                      <textarea
                        className="form-control"
                        rows="3"
                        placeholder="Explain why the complaint status is changing..."
                        value={statusNote}
                        onChange={(event) => setStatusNote(event.target.value)}
                      />
                    </div>

                    {/* Submit the status update to Django. */}
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleStatusUpdate}
                      disabled={!newStatus || updatingStatus}
                    >
                      {updatingStatus
                        ? 'Updating...'
                        : 'Update Status'}
                    </button>

                  </div>


                  {/* Allow administrators to add notes without changing status. */}
                  <div className="border-top pt-4 mt-4">

                    <h6 className="fw-bold mb-3">
                      Administrator Follow-up Note
                    </h6>

                    <p className="text-secondary small">
                      Record additional observations or follow-up updates
                      without changing the complaint status.
                    </p>

                    {/* Display successful note submission feedback. */}
                    {adminNoteMessage && (
                      <div className="alert alert-success">
                        {adminNoteMessage}
                      </div>
                    )}

                    {/* Display note submission errors. */}
                    {adminNoteError && (
                      <div className="alert alert-danger">
                        {adminNoteError}
                      </div>
                    )}

                    {/* Enter an administrator follow-up note. */}
                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        Follow-up Note
                      </label>

                      <textarea
                        className="form-control"
                        rows="3"
                        placeholder="Enter your follow-up observations..."
                        value={adminNote}
                        onChange={(event) => {
                          setAdminNote(event.target.value)
                          setAdminNoteMessage('')
                          setAdminNoteError('')
                        }}
                      />
                    </div>

                    {/* Save the note without changing complaint status. */}
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={handleAdminNoteSubmit}
                      disabled={!adminNote.trim() || savingAdminNote}
                    >
                      {savingAdminNote
                        ? 'Saving Note...'
                        : 'Add Administrator Note'}
                    </button>

                  </div>


                  {/* AI-generated complaint analysis. */}
                  <div className="border-top pt-3">
                    <h6 className="fw-bold mb-3">
                      AI Analysis
                    </h6>

                    <div className="mb-3">
                      <small className="text-secondary">
                        AI Suggested Category
                      </small>
                      <p className="fw-semibold mb-0">
                        {selectedComplaint.ai_suggested_category || 'Not available'}
                      </p>
                    </div>

                    <div className="mb-3">
                      <small className="text-secondary">
                        AI Confidence
                      </small>
                      <p className="fw-semibold mb-0">
                        {selectedComplaint.ai_confidence != null
                          ? `${(Number(selectedComplaint.ai_confidence) * 100).toFixed(2)}%`
                          : 'Not available'}
                      </p>
                    </div>

                    <div>
                      <small className="text-secondary">
                        AI Analysis Notes
                      </small>
                      <p className="mb-0">
                        {selectedComplaint.ai_analysis_notes || 'No AI analysis notes available.'}
                      </p>
                    </div>
                  </div>

                  {/* Display the complaint's status change history. */}
                  <div className="border-top pt-4 mt-4">

                    <h6 className="fw-bold mb-3">
                      Status History
                    </h6>

                    {/* Display a message if no history is available. */}
                    {(!selectedComplaint.status_history ||
                      selectedComplaint.status_history.length === 0) && (
                        <p className="text-secondary small">
                          No status history available.
                        </p>
                      )}

                    {/* Display each recorded status transition. */}
                    {selectedComplaint.status_history?.length > 0 && (
                      <div className="table-responsive">
                        <table className="table table-sm align-middle">

                          <thead>
                            <tr>
                              <th>Previous Status</th>
                              <th>New Status</th>
                              <th>Changed By</th>
                              <th>Note</th>
                              <th>Date</th>
                            </tr>
                          </thead>

                          <tbody>
                            {selectedComplaint.status_history.map((history) => (
                              <tr key={history.id}>

                                <td>
                                  {history.previous_status || 'Initial'}
                                </td>

                                <td>
                                  {/* Display each historical status using its matching colour. */}
                                  <span className={`status-badge status-${history.new_status.toLowerCase().replaceAll('_', '-')}`}>
                                    {history.new_status.replaceAll('_', ' ')}
                                  </span>
                                </td>

                                <td>
                                  {history.changed_by_username || 'System'}
                                </td>

                                <td>
                                  {history.note || 'No note provided'}
                                </td>

                                <td>
                                  {new Date(
                                    history.created_at
                                  ).toLocaleString()}
                                </td>

                              </tr>
                            ))}
                          </tbody>

                        </table>
                      </div>
                    )}

                  </div>

                </div>
              </section>




            </>
          )}


        </div>
      </section>

    </main>
  )
}

// Root component controls authentication and the main application layout.
function App() {

  // Store the currently authenticated administrator's profile.
  // A null value means that no administrator is logged in.
  const [user, setUser] = useState(null)

  // Track whether the application is checking an existing login session.
  const [checkingAuth, setCheckingAuth] = useState(true)

  // Track the administrator's currently selected page.
  const [currentPage, setCurrentPage] = useState('dashboard')

  // Controls whether the public citizen registration page is displayed.
  const [showRegistration, setShowRegistration] = useState(false)

  // Track whether the instructor backend dashboard URL is active.
  const [isBackendDashboard, setIsBackendDashboard] = useState(
    window.location.pathname === '/backend-dashboard'
  )

  // Keep the dashboard view synchronized with browser Back and Forward.
  useEffect(() => {
    function handleLocationChange() {
      setIsBackendDashboard(
        window.location.pathname === '/backend-dashboard'
      )
    }

    window.addEventListener('popstate', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  // Check for an existing login session when the application loads.
  useEffect(() => {

    // Retrieve the access token saved during login.
    const accessToken = sessionStorage.getItem('accessToken')

    // If no token exists, allow the user to see the login screen.
    if (!accessToken) {
      setCheckingAuth(false)
      return
    }

    // Verify the saved token by requesting the user's profile.
    api.get('/users/me/')
      .then((response) => {
        // Allow administrators, citizens and field staff to restore their sessions.
        if (['ADMIN', 'CITIZEN', 'FIELD_STAFF'].includes(response.data.role)) {
          setUser(response.data)
        } else {

          // Remove tokens belonging to unsupported accounts.
          sessionStorage.removeItem('accessToken')
          sessionStorage.removeItem('refreshToken')
        }
      })
      .catch(() => {

        // Remove tokens that are invalid or expired.
        sessionStorage.removeItem('accessToken')
        sessionStorage.removeItem('refreshToken')
      })
      .finally(() => {

        // Finish checking the existing login session.
        setCheckingAuth(false)
      })

  }, [])

  // Receive the administrator profile after successful login.
  function handleLogin(authenticatedUser) {
    setUser(authenticatedUser)
  }

  // Open the separate instructor backend dashboard.
  function openBackendDashboard() {
    window.history.pushState({}, '', '/backend-dashboard')
    setIsBackendDashboard(true)
  }

  // Return to the normal administrator dashboard.
  function closeBackendDashboard() {
    window.history.pushState({}, '', '/')
    setIsBackendDashboard(false)
    setCurrentPage('dashboard')
  }

  // End the current user's session.
  function handleLogout() {

    // Remove the saved JWT access token.
    sessionStorage.removeItem('accessToken')

    // Remove the saved JWT refresh token.
    sessionStorage.removeItem('refreshToken')

    // Clear the authenticated user from React state.
    setUser(null)

    // Return the application to its initial page.
    setCurrentPage('dashboard')
  }

  // Display a loading message while checking an existing session.
  if (checkingAuth) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <p className="text-secondary">Checking authentication...</p>
      </div>
    )
  }

  // Display the login page when no administrator is authenticated.
  // Display the public citizen registration page when requested.
  if (!user && showRegistration) {
    return (
      <CitizenRegistration
        onBackToLogin={() => setShowRegistration(false)}
      />
    )
  }

  // Otherwise, display the login page.
  if (!user) {
    return (
      <Login
        onLogin={handleLogin}
        onRegister={() => setShowRegistration(true)}
      />
    )
  }

  // Display the citizen portal when a citizen is authenticated.
  // Citizens must not see the administrator dashboard.
  if (user.role === 'CITIZEN') {
    return (
      <CitizenPortal
        user={user}
        onLogout={handleLogout}
      />
    )
  }

  // Display the field staff portal when a field staff member is authenticated.
  if (user.role === 'FIELD_STAFF') {
    return (
      <FieldStaffPortal
        user={user}
        onLogout={handleLogout}
      />
    )
  }

  // Display the separate backend dashboard to authenticated administrators.
  if (isBackendDashboard && user.role === 'ADMIN') {
    return (
      <BackendDashboard
        user={user}
        onLogout={handleLogout}
        onBack={closeBackendDashboard}
      />
    )
  }

  // Display the administrator dashboard for authenticated administrators.
  return (
    <div className="app-layout">

      {/* Pass the selected page and navigation function to the sidebar. */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <div className="main-area flex-grow-1">
        <Topbar onLogout={handleLogout} />

        {/* Display the page selected by the administrator. */}
        {currentPage === 'dashboard' && <Dashboard />}

        {/* Display the full complaint management page. */}
        {currentPage === 'complaints' && <ComplaintsPage />}

        {/* Display assignment management when the Assignments menu is selected. */}
        {currentPage === 'assignments' && <AssignmentsPage />}

        {/* Display the Departments page when Departments is selected. */}
        {currentPage === 'departments' && <DepartmentsPage />}

        {/* Display the Field Staff page when Field Staff is selected. */}
        {currentPage === 'staff' && <FieldStaffPage />}

        {/* Display the Notifications page when Notifications is selected. */}
        {currentPage === 'notifications' && <NotificationsPage />}

        {/* Display the Users page when Users is selected. */}
        {currentPage === 'users' && <UsersPage />}

        {/* Display the Reports dashboard when Reports is selected. */}
        {currentPage === 'reports' && <ReportsPage />}

        {/* Display community hotspot analysis for administrators. */}
        {currentPage === 'hotspots' && <HotspotAnalysisPage />}
      </div>
    </div>
  )

}

// Export App so main.jsx can render the application.
export default App
