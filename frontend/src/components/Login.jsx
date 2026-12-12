
// Import useState to manage the login form and its changing values.
import { useState } from 'react'

// Import the shared Axios client used to communicate with Django.
import api from '../api/axios'

// Login component handles administrator authentication.
// onLogin is a function received from the parent App component.
// It is called after the administrator successfully authenticates.
function Login({ onLogin, onRegister }) {

    // Store the username entered into the login form.
    const [username, setUsername] = useState('')

    // Store the password entered into the login form.
    const [password, setPassword] = useState('')

    // Store error messages that should be displayed to the user.
    const [error, setError] = useState('')

    // Track whether a login request is currently being processed.
    // This prevents repeated submissions while waiting for Django.
    const [loading, setLoading] = useState(false)

    // Handle submission of the administrator login form.
    async function handleSubmit(event) {

        // Prevent the browser from refreshing the page after form submission.
        event.preventDefault()

        // Clear any error message from a previous login attempt.
        setError('')

        // Indicate that the login request has started.
        setLoading(true)

        try {

            // STEP 1: Authenticate the user with Django.
            // Send the username and password to the JWT token endpoint.
            // Django verifies the credentials and returns access and refresh tokens.
            const tokenResponse = await api.post('/api/token/', {
                username,
                password,
            })

            // Extract the access token used to authenticate protected API requests.
            const accessToken = tokenResponse.data.access

            // Extract the refresh token used to obtain a new access token later.
            const refreshToken = tokenResponse.data.refresh

            // STEP 2: Retrieve the authenticated user's profile.
            // Include the access token in the request so Django knows who is logged in.
            const profileResponse = await api.get('/users/me/', {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })

            // Store the user information returned by the backend.
            const user = profileResponse.data

            // STEP 3: Check the authenticated user's role.
            // Administrators, citizens and field staff can access their respective portals.
            if (!['ADMIN', 'CITIZEN', 'FIELD_STAFF'].includes(user.role)) {

                // Display an access-denied message for unsupported roles.
                setError('Access denied. This account cannot access these portals.')

                // Stop the login process without saving the tokens.
                return
            }

            // STEP 4: Store authentication tokens in sessionStorage.
            // The access token is attached to subsequent protected API requests.
            // sessionStorage keeps the tokens for the current browser tab session.
            sessionStorage.setItem('accessToken', accessToken)
            sessionStorage.setItem('refreshToken', refreshToken)

            // STEP 5: Notify the parent App component that login succeeded.
            // Pass the authenticated administrator's profile to the application.
            onLogin(user)

        } catch (err) {

            // Handle authentication or network errors.
            // Display Django's error message when available.
            // Otherwise, display a general login failure message.
            setError(
                err.response?.data?.detail ||
                'Login failed. Please check your username and password.'
            )

        } finally {

            // Stop the loading state whether login succeeds or fails.
            setLoading(false)
        }
    }

    // Render the administrator login interface.
    return (

        // Full-page container that centres the login card horizontally and vertically.
        <div className="login-page d-flex align-items-center justify-content-center">

            {/* Bootstrap card containing the login form. */}
            <div className="card login-card border-0 shadow-lg">

                <div className="card-body p-4 p-md-5">

                    {/* Application branding and portal identification. */}
                    <div className="text-center mb-4">

                        {/* MtaaSmart brand icon. */}
                        <div className="brand-icon login-brand mx-auto mb-3">

                        </div>

                        {/* Application name. */}
                        <h3 className="fw-bold">MtaaSmart AI</h3>

                        {/* Identifies this as the administrator login portal. */}
                        <p className="text-secondary">
                            Community Reporting Portal
                        </p>
                    </div>

                    {/* Login form introduction. */}
                    <h5 className="fw-bold mb-1">Welcome back</h5>

                    <p className="text-secondary small mb-4">
                        Sign in to report, track and manage community issues.
                    </p>

                    {/* Display an error message only when an error exists. */}
                    {error && (
                        <div className="alert alert-danger small" role="alert">
                            {error}
                        </div>
                    )}

                    {/* Login form calls handleSubmit when submitted. */}
                    <form onSubmit={handleSubmit}>

                        {/* Username input field. */}
                        <div className="mb-3">

                            <label htmlFor="username" className="form-label">
                                Username
                            </label>

                            <input
                                id="username"
                                type="text"
                                className="form-control"
                                placeholder="Enter your username"

                                // Connect the input to the username state.
                                value={username}

                                // Update username state whenever the user types.
                                onChange={(event) => setUsername(event.target.value)}

                                // Help the browser identify this as a username field.
                                autoComplete="username"

                                // Prevent submission without a username.
                                required
                            />
                        </div>

                        {/* Password input field. */}
                        <div className="mb-4">

                            <label htmlFor="password" className="form-label">
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                className="form-control"
                                placeholder="Enter your password"

                                // Connect the input to the password state.
                                value={password}

                                // Update password state whenever the user types.
                                onChange={(event) => setPassword(event.target.value)}

                                // Help the browser identify this as a password field.
                                autoComplete="current-password"

                                // Prevent submission without a password.
                                required
                            />
                        </div>

                        {/* Submit button sends the login request to Django. */}
                        <button
                            type="submit"
                            className="btn login-button w-100 py-2"

                            // Disable the button while authentication is processing.
                            disabled={loading}
                        >

                            {/* Change button text to indicate that login is processing. */}
                            {loading ? 'Signing in...' : 'Sign In'}

                        </button>

                    </form>

                    {/* Link for citizens who do not have an account yet. */}
                    <div className="text-center mt-4 mb-3">

                        <p className="text-secondary small mb-1">
                            Don't have an account?
                        </p>

                        <button
                            type="button"
                            className="btn btn-link text-decoration-none fw-semibold"
                            onClick={onRegister}
                        >
                            Create a Citizen Account
                        </button>

                    </div>

                    {/* Application footer. */}
                    <p className="text-center text-secondary small mb-0">
                        MtaaSmart AI · Community Reporting System
                    </p>

                </div>
            </div>
        </div>
    )
}

// Export Login so it can be imported and displayed by App.jsx.
export default Login
