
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

      {/* Page heading and description. */}
      <div className="mb-4">
        <h3>User Management</h3>
        <p className="text-muted">
          View and monitor registered MtaaSmart user accounts.
        </p>
      </div>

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

                    </tr>

                  ))}
                </tbody>

              </table>
            </div>

          )}

        </div>
      </div>

    </div>
  )
}

// Make the Users page available to App.jsx.
export default UsersPage
