
// Import React hooks for storing and loading notification records.
import { useState, useEffect } from 'react'

// Import the shared Axios client for communicating with Django.
import api from '../api/axios'

// Displays notifications belonging to the logged-in user.
function NotificationsPage() {

  // Store notification records returned by Django.
  const [notifications, setNotifications] = useState([])

  // Store the number of unread notifications.
  const [unreadCount, setUnreadCount] = useState(0)

  // Track whether notifications are still loading.
  const [loading, setLoading] = useState(true)

  // Store any error encountered while loading notifications.
  const [error, setError] = useState('')

  // Track which notification is currently being marked as read.
  const [updatingId, setUpdatingId] = useState(null)

  // Retrieve notifications and unread count from Django.
  useEffect(() => {

    // Define the function that loads notification records.
    const fetchNotifications = async () => {
      try {

        // Request notifications belonging to the logged-in user.
        const response = await api.get('/notifications/')

        // Support both paginated and non-paginated responses.
        const records = response.data.results || response.data

        // Store the notification records.
        setNotifications(records)

      } catch (err) {

        // Display an error if notifications cannot be retrieved.
        setError('Unable to load notifications. Please try again.')

        // Log the actual error for debugging.
        console.error('Error fetching notifications:', err)

      } finally {

        // Stop displaying the loading message.
        setLoading(false)
      }
    }

    // Retrieve the unread notification count.
    const fetchUnreadCount = async () => {
      try {

        // Request the unread notification count from Django.
        const response = await api.get('/notifications/unread-count/')

        // Store the unread count returned by the API.
        setUnreadCount(response.data.unread_count)

      } catch (err) {

        // Log count errors without preventing the notification list from loading.
        console.error('Error fetching unread count:', err)
      }
    }

    // Load both notification data and unread count.
    fetchNotifications()
    fetchUnreadCount()

  }, [])

  // Mark a notification as read.
  const markAsRead = async (notificationId) => {
    try {

      // Track the notification currently being updated.
      setUpdatingId(notificationId)

      // Send a PATCH request to Django to mark it as read.
      await api.patch(`/notifications/${notificationId}/read/`)

      // Update the notification locally after Django confirms success.
      setNotifications(previousNotifications =>
        previousNotifications.map(notification =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification
        )
      )

      // Reduce the unread count without allowing a negative value.
      setUnreadCount(previousCount => Math.max(0, previousCount - 1))

    } catch (err) {

      // Log the actual error for debugging.
      console.error('Error marking notification as read:', err)

      // Inform the user that the update failed.
      alert('Unable to mark notification as read. Please try again.')

    } finally {

      // Clear the updating indicator.
      setUpdatingId(null)
    }
  }

  // Display a loading message while Django responds.
  if (loading) {
    return <p>Loading notifications...</p>
  }

  // Display an error if the notification request failed.
  if (error) {
    return <p className="text-danger">{error}</p>
  }

  // Display the Notifications management interface.
  return (
    <div className="container-fluid">

      {/* Page heading and description. */}
      <div className="mb-4">
        <h3>Notifications</h3>
        <p className="text-muted">
          View updates and alerts related to your community activities.
        </p>
      </div>

      {/* Display the unread notification count. */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h6 className="text-muted">Unread Notifications</h6>
          <h3>{unreadCount}</h3>
        </div>
      </div>

      {/* Display all notifications. */}
      <div className="card shadow-sm">
        <div className="card-body">

          <h5 className="mb-3">All Notifications</h5>

          {notifications.length === 0 ? (

            // Display a message when the user has no notifications.
            <p className="text-muted">
              You have no notifications at the moment.
            </p>

          ) : (

            <div className="list-group list-group-flush">

              {notifications.map(notification => (

                <div
                  key={notification.id}
                  className="list-group-item py-3"
                >

                  <div className="d-flex justify-content-between align-items-start gap-3">

                    <div className="flex-grow-1">

                      {/* Display the notification title. */}
                      <h6 className="mb-1">
                        {notification.title}
                      </h6>

                      {/* Display the notification message. */}
                      <p className="mb-2 text-muted">
                        {notification.message}
                      </p>

                      {/* Display notification category and creation date. */}
                      <small className="text-muted">
                        {notification.notification_type}
                        {' • '}
                        {new Date(notification.created_at).toLocaleString()}
                      </small>

                      {/* Display the related complaint when available. */}
                      {notification.complaint && (
                        <div className="mt-1">
                          <small className="text-muted">
                            Complaint #{notification.complaint}
                          </small>
                        </div>
                      )}

                    </div>

                    <div className="text-end">

                      {/* Show whether the notification has been read. */}
                      {notification.is_read ? (

                        <span className="badge bg-secondary">
                          Read
                        </span>

                      ) : (

                        <>
                          <span className="badge bg-primary mb-2">
                            Unread
                          </span>

                          {/* Allow the user to mark an unread notification as read. */}
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary d-block"
                            disabled={updatingId === notification.id}
                            onClick={() => markAsRead(notification.id)}
                          >
                            {updatingId === notification.id
                              ? 'Updating...'
                              : 'Mark as read'}
                          </button>
                        </>

                      )}

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>
      </div>

    </div>
  )
}

// Make the Notifications page available to App.jsx.
export default NotificationsPage
