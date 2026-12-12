
// Import React hooks for managing and loading user records.
import { useState, useEffect } from 'react'

// Import the shared Axios client for communicating with Django.
import api from '../api/axios'

// Displays registered user accounts from the Django backend.
function UsersPage() {

  // Store all user accounts returned by Django.
  const [users, setUsers] = useState([])

  // Track whether user records are still loading.
  const [loading, setLoading] = useState(true)

  // Store any error encountered while retrieving users.
  const [error, setError] = useState('')

  // Control the visibility of the administrator registration form.
  const [showForm, setShowForm] = useState(false)

  // Store the new administrator's details.
  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: '',
    role: 'ADMIN',
  })

  // Track the account creation request.
  const [saving, setSaving] = useState(false)

  // Display registration success or error messages.
  const [formMessage, setFormMessage] = useState('')

  // Track the user account currently being edited.
  const [editingUserId, setEditingUserId] = useState(null)

  // Store the editable account information.
  const [editFormData, setEditFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
  })

  // Track the account update request.
  const [updating, setUpdating] = useState(false)

  // Display feedback after editing an account.
  const [editMessage, setEditMessage] = useState('')

  // Track the user whose password is being reset.
  const [resetUserId, setResetUserId] = useState(null)

  // Store the new password entered by the administrator.
  const [newPassword, setNewPassword] = useState('')

  // Track the password reset request.
  const [resetting, setResetting] = useState(false)

  // Display password reset feedback.
  const [resetMessage, setResetMessage] = useState('')

  // Load registered users when the page first opens.
  useEffect(() => {

    // Define the function that retrieves user accounts.
    const fetchUsers = async () => {
      try {

        // Request all user accounts from the administrator-only endpoint.
        const response = await api.get('/users/')

        // Support both paginated and non-paginated Django responses.
        const records = response.data.results || response.data

        // Store the user records.
        setUsers(records)

      } catch (err) {

        // Display an error if the request fails.
        setError('Unable to load user accounts. Please try again.')

        // Log the actual error for debugging.
        console.error('Error fetching users:', err)

      } finally {

        // Stop displaying the loading message.
        setLoading(false)
      }
    }

    // Execute the function.
    fetchUsers()

  }, [])

  // Calculate the number of active user accounts.
  const activeUsers = users.filter(user => user.is_active).length

  // Calculate the number of inactive user accounts.
  const inactiveUsers = users.filter(user => !user.is_active).length

  // Update a form field when the administrator types.
  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormData(previousData => ({
      ...previousData,
      [name]: value,
    }))
  }

  // Submit a new administrator account to Django.
  const handleCreateAdmin = async (event) => {
    event.preventDefault()

    setSaving(true)
    setFormMessage('')

    try {
      // Send the new administrator details to the backend.
      await api.post('/users/create-employee/', formData)

      setFormMessage('Administrator account created successfully!')

      // Clear the form after successful registration.
      setFormData({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        password: '',
        role: 'ADMIN',
      })

      // Refresh the user list after creating the administrator.
      const response = await api.get('/users/')
      const records = response.data.results || response.data

      setUsers(records)

    } catch (err) {

      // Display validation errors returned by Django.
      const backendErrors = err.response?.data

      setFormMessage(
        backendErrors
          ? JSON.stringify(backendErrors)
          : 'Unable to create administrator account. Please try again.'
      )

      console.error('Administrator registration error:', err)

    } finally {
      setSaving(false)
    }
  }

  // Update a field in the edit form.
  const handleEditInputChange = (event) => {
    const { name, value } = event.target

    setEditFormData(previousData => ({
      ...previousData,
      [name]: value,
    }))
  }

  // Load an existing user's details into the edit form.
  const handleStartEdit = (user) => {
    setEditingUserId(user.id)

    setEditFormData({
      first_name: user.first_name || '',
      last_name: user.last_name || '',
      email: user.email || '',
      phone_number: user.phone_number || '',
    })

    setEditMessage('')
  }

  // Cancel editing and close the edit form.
  const handleCancelEdit = () => {
    setEditingUserId(null)
    setEditMessage('')
  }

  // Save the updated user information.
  const handleUpdateUser = async (event) => {
    event.preventDefault()

    setUpdating(true)
    setEditMessage('')

    try {
      await api.patch(`/users/${editingUserId}/`, editFormData)

      setEditMessage('User information updated successfully!')

      // Refresh the user list to display the latest information.
      const response = await api.get('/users/')
      const records = response.data.results || response.data

      setUsers(records)
      setEditingUserId(null)

    } catch (err) {
      const backendErrors = err.response?.data

      setEditMessage(
        backendErrors
          ? JSON.stringify(backendErrors)
          : 'Unable to update user information. Please try again.'
      )

      console.error('User update error:', err)

    } finally {
      setUpdating(false)
    }
  }

  // Open the password reset form for a selected user.
  const handleStartPasswordReset = (user) => {
    setResetUserId(user.id)
    setNewPassword('')
    setResetMessage('')
  }

  // Cancel the password reset operation.
  const handleCancelPasswordReset = () => {
    setResetUserId(null)
    setNewPassword('')
    setResetMessage('')
  }

  // Submit a new password to the Django backend.
  const handlePasswordReset = async (event) => {
    event.preventDefault()

    setResetting(true)
    setResetMessage('')

    try {
      await api.post(
        `/users/${resetUserId}/reset-password/`,
        { new_password: newPassword }
      )

      setResetMessage('Password reset successfully!')
      setNewPassword('')

    } catch (err) {
      const backendErrors = err.response?.data

      setResetMessage(
        backendErrors
          ? JSON.stringify(backendErrors)
          : 'Unable to reset password. Please try again.'
      )

      console.error('Password reset error:', err)

    } finally {
      setResetting(false)
    }
  }

  // Display a loading message while Django responds.
  if (loading) {
    return <p>Loading users...</p>
  }

  // Display an error if the request was unsuccessful.
  if (error) {
    return <p className="text-danger">{error}</p>
  }

  // Display the Users Management interface.
  return (
    <div className="container-fluid">

      {/* Page heading, description, and administrator registration button. */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h3>User Management</h3>
          <p className="text-muted mb-0">
            View and monitor registered MtaaSmart user accounts.
          </p>
        </div>

        {/* Show or hide the administrator registration form. */}
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm)
            setFormMessage('')
          }}
        >
          {showForm ? 'Cancel' : '+ Add Administrator'}
        </button>
      </div>

      {/* Administrator registration form. */}
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="mb-3">Create Administrator Account</h5>

            <form onSubmit={handleCreateAdmin}>

              {/* Account username. */}
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Email address. */}
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* First and last names. */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    name="first_name"
                    className="form-control"
                    value={formData.first_name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    className="form-control"
                    value={formData.last_name}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Phone number. */}
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  name="phone_number"
                  className="form-control"
                  value={formData.phone_number}
                  onChange={handleInputChange}
                />
              </div>

              {/* Temporary account password. */}
              <div className="mb-3">
                <label className="form-label">Temporary Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Submit the new administrator account. */}
              <button
                type="submit"
                className="btn btn-success"
                disabled={saving}
              >
                {saving ? 'Creating Account...' : 'Create Administrator'}
              </button>

              {/* Display registration feedback. */}
              {formMessage && (
                <p className="mt-3 mb-0 text-info">
                  {formMessage}
                </p>
              )}

            </form>
          </div>
        </div>
      )}

      {/* Display account statistics. */}
      <div className="row g-3 mb-4">

        {/* Display the total number of registered users. */}
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted">Total Users</h6>
              <h3>{users.length}</h3>
            </div>
          </div>
        </div>

        {/* Display the number of active users. */}
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted">Active Users</h6>
              <h3>{activeUsers}</h3>
            </div>
          </div>
        </div>

        {/* Display the number of inactive users. */}
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted">Inactive Users</h6>
              <h3>{inactiveUsers}</h3>
            </div>
          </div>
        </div>

      </div>

      {/* Display registered users in a table. */}
      <div className="card shadow-sm">
        <div className="card-body">

          <h5 className="mb-3">All Registered Users</h5>

          {users.length === 0 ? (

            // Display a message when no accounts exist.
            <p className="text-muted">
              No registered users found.
            </p>

          ) : (
            <>

              {/* Reset the password of a selected user. */}
              {resetUserId !== null && (
                <div className="card shadow-sm mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Reset User Password</h5>
                  </div>

                  <div className="card-body">
                    <form onSubmit={handlePasswordReset}>
                      <div className="mb-3">
                        <label className="form-label">New Password</label>

                        <input
                          type="password"
                          className="form-control"
                          value={newPassword}
                          onChange={(event) => setNewPassword(event.target.value)}
                          placeholder="Enter a new password"
                          required
                        />
                      </div>

                      {resetMessage && (
                        <div className="alert alert-info">
                          {resetMessage}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="btn btn-warning me-2"
                        disabled={resetting}
                      >
                        {resetting ? 'Resetting...' : 'Reset Password'}
                      </button>

                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleCancelPasswordReset}
                      >
                        Cancel
                      </button>
                    </form>
                  </div>
                </div>
              )}
              {/* Edit an existing user account. */}
              {editingUserId !== null && (
                <div className="card shadow-sm mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Edit User Information</h5>
                  </div>

                  <div className="card-body">
                    <form onSubmit={handleUpdateUser}>
                      <div className="row">

                        <div className="col-md-6 mb-3">
                          <label className="form-label">First Name</label>
                          <input
                            type="text"
                            name="first_name"
                            className="form-control"
                            value={editFormData.first_name}
                            onChange={handleEditInputChange}
                          />
                        </div>

                        <div className="col-md-6 mb-3">
                          <label className="form-label">Last Name</label>
                          <input
                            type="text"
                            name="last_name"
                            className="form-control"
                            value={editFormData.last_name}
                            onChange={handleEditInputChange}
                          />
                        </div>

                        <div className="col-md-6 mb-3">
                          <label className="form-label">Email Address</label>
                          <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={editFormData.email}
                            onChange={handleEditInputChange}
                          />
                        </div>

                        <div className="col-md-6 mb-3">
                          <label className="form-label">Phone Number</label>
                          <input
                            type="text"
                            name="phone_number"
                            className="form-control"
                            value={editFormData.phone_number}
                            onChange={handleEditInputChange}
                          />
                        </div>

                      </div>

                      {editMessage && (
                        <div className="alert alert-info">
                          {editMessage}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="btn btn-success me-2"
                        disabled={updating}
                      >
                        {updating ? 'Saving...' : 'Save Changes'}
                      </button>

                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </form>
                  </div>
                </div>
              )}

              <div className="table-responsive">
                <table className="table table-hover align-middle">

                  {/* Define the table column headings. */}
                  <thead>
                    <tr>
                      <th></th>
                      <th>Username</th>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Phone Number</th>
                      <th>Role</th>
                      <th>Date Joined</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  {/* Display each registered user. */}
                  <tbody>
                    {users.map((user, index) => (

                      <tr key={user.id}>

                        <td>{index + 1}</td>

                        <td>{user.username}</td>

                        <td>
                          {`${user.first_name || ''} ${user.last_name || ''}`.trim() || 'Not provided'}
                        </td>

                        <td>{user.email || 'Not provided'}</td>

                        <td>{user.phone_number || 'Not provided'}</td>

                        <td>
                          <span className="badge bg-info text-dark">
                            {user.role}
                          </span>
                        </td>

                        <td>
                          {user.date_joined
                            ? new Date(user.date_joined).toLocaleDateString()
                            : 'Not available'}
                        </td>

                        <td>
                          {user.is_active ? (

                            <span className="badge bg-success">
                              Active
                            </span>

                          ) : (

                            <span className="badge bg-secondary">
                              Inactive
                            </span>

                          )}
                        </td>

                        <td>
                          {/* Open the user editing form. */}
                          <button
                            className="btn btn-sm btn-primary me-2 mb-1"
                            onClick={() => handleStartEdit(user)}
                          >
                            Edit
                          </button>

                          {/* Open the password reset form. */}
                          <button
                            className="btn btn-sm btn-warning mb-1"
                            onClick={() => handleStartPasswordReset(user)}
                          >
                            Reset Password
                          </button>
                        </td>

                      </tr>

                    ))}
                  </tbody>

                </table>
              </div>
            </>
          )}

        </div>
      </div>

    </div>
  )
}

// Make the Users page available to App.jsx.
export default UsersPage
