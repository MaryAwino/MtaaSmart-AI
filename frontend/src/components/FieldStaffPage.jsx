
// Import React hooks for storing and loading field staff records.
import { useState, useEffect } from 'react'

// Import the shared Axios client for communicating with Django.
import api from '../api/axios'

// Displays field staff accounts retrieved from the Django backend.
function FieldStaffPage() {

  // Store the field staff records returned by Django.
  const [fieldStaff, setFieldStaff] = useState([])

  // Track whether the records are still loading.
  const [loading, setLoading] = useState(true)

  // Store any error returned when fetching field staff.
  const [error, setError] = useState('')

  // Load field staff records when the page first opens.
  useEffect(() => {

    // Define the function that retrieves field staff accounts.
    const fetchFieldStaff = async () => {
      try {

        // Request user records from the Django users endpoint.
        const response = await api.get('/users/')

        // Support both paginated and non-paginated Django responses.
        const users = response.data.results || response.data

        // Keep only active users whose role is FIELD_STAFF.
        const staff = users.filter(
          user => user.role === 'FIELD_STAFF' && user.is_active
        )

        // Save the filtered field staff records.
        setFieldStaff(staff)

      } catch (err) {

        // Display a helpful message if the request fails.
        setError('Unable to load field staff. Please try again.')

        // Log the actual error for debugging.
        console.error('Error fetching field staff:', err)

      } finally {

        // Stop displaying the loading message.
        setLoading(false)
      }
    }

    // Execute the function.
    fetchFieldStaff()

  }, [])

  // Display a loading message while Django responds.
  if (loading) {
    return <p>Loading field staff...</p>
  }

  // Display an error if the request was unsuccessful.
  if (error) {
    return <p className="text-danger">{error}</p>
  }

  // Display the Field Staff management interface.
  return (
    <div className="container-fluid">

      {/* Page heading and description. */}
      <div className="mb-4">
        <h3>Field Staff Management</h3>
        <p className="text-muted">
          View and manage registered community field staff.
        </p>
      </div>

      {/* Display the total number of active field staff. */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h6 className="text-muted">Total Active Field Staff</h6>
          <h3>{fieldStaff.length}</h3>
        </div>
      </div>

      {/* Display the field staff records in a table. */}
      <div className="card shadow-sm">
        <div className="card-body">

          <h5 className="mb-3">All Field Staff</h5>

          {fieldStaff.length === 0 ? (

            // Display this message when no active field staff exist.
            <p className="text-muted">
              No active field staff records found.
            </p>

          ) : (

            <div className="table-responsive">
              <table className="table table-hover align-middle">

                {/* Define the table column headings. */}
                <thead>
                  <tr>
                    <th></th>
                    <th>Full Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                    <th>Status</th>
                  </tr>
                </thead>

                {/* Display each field staff account. */}
                <tbody>
                  {fieldStaff.map((staff, index) => (

                    <tr key={staff.id}>

                      <td>{index + 1}</td>

                      <td>
                        {`${staff.first_name || ''} ${staff.last_name || ''}`.trim() || 'Not provided'}
                      </td>

                      <td>{staff.username}</td>

                      <td>{staff.email || 'Not provided'}</td>

                      <td>{staff.phone_number || 'Not provided'}</td>

                      <td>
                        <span className="badge bg-success">
                          Active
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

    </div>
  )
}

// Make the Field Staff page available to App.jsx.
export default FieldStaffPage
