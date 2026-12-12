
import { useState } from 'react'
import api from '../api/axios'

// Public registration form for new MtaaSmart AI citizens.
function CitizenRegistration({ onBackToLogin }) {

    // Store the citizen's registration details.
    const [formData, setFormData] = useState({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        password: '',
        confirmPassword: '',
    })

    // Store registration errors and success messages.
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Track whether registration is being processed.
    const [loading, setLoading] = useState(false)

    // Update the appropriate form field when the citizen types.
    function handleChange(event) {
        const { name, value } = event.target

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }))
    }

    // Submit the registration details to Django.
    async function handleSubmit(event) {
        event.preventDefault()

        setError('')
        setSuccess('')

        // Make sure both password fields match.
        if (formData.password !== formData.confirmPassword) {
            setError('The passwords do not match.')
            return
        }

        setLoading(true)

        try {
            // Send the registration details to the public API.
            // Do not send confirmPassword because Django does not need it.
            await api.post('/users/register/', {
                username: formData.username,
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                phone_number: formData.phone_number,
                password: formData.password,
            })

            setSuccess(
                'Your account has been created successfully. You can now sign in.'
            )

            // Clear the registration fields after successful creation.
            setFormData({
                username: '',
                first_name: '',
                last_name: '',
                email: '',
                phone_number: '',
                password: '',
                confirmPassword: '',
            })

        } catch (err) {
            // Django may return validation errors for individual fields.
            const responseData = err.response?.data

            if (responseData) {
                const messages = Object.entries(responseData)
                    .map(([field, errors]) => {
                        const errorMessages = Array.isArray(errors)
                            ? errors.join(' ')
                            : String(errors)

                        return `${field}: ${errorMessages}`
                    })

                setError(messages.join(' '))
            } else {
                setError('Registration failed. Please check your connection and try again.')
            }

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-page d-flex align-items-center justify-content-center">

            <div className="card login-card border-0 shadow-lg">

                <div className="card-body p-4 p-md-5">

                    {/* Application heading. */}
                    <div className="text-center mb-4">
                        <h3 className="fw-bold">MtaaSmart AI</h3>
                        <p className="text-secondary">
                            Community Reporting System
                        </p>
                    </div>

                    <h5 className="fw-bold mb-1">Create Your Account</h5>

                    <p className="text-secondary small mb-4">
                        Register to report community issues and track their progress.
                    </p>

                    {/* Display registration errors. */}
                    {error && (
                        <div className="alert alert-danger small" role="alert">
                            {error}
                        </div>
                    )}

                    {/* Display successful registration message. */}
                    {success && (
                        <div className="alert alert-success small" role="alert">
                            {success}
                            <div className="mt-2">
                                <button
                                    type="button"
                                    className="btn btn-success btn-sm"
                                    onClick={onBackToLogin}
                                >
                                    Go to Sign In
                                </button>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* First and last name. */}
                        <div className="row g-3 mb-3">

                            <div className="col-md-6">
                                <label htmlFor="first_name" className="form-label">
                                    First Name
                                </label>

                                <input
                                    id="first_name"
                                    name="first_name"
                                    type="text"
                                    className="form-control"
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    autoComplete="given-name"
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label htmlFor="last_name" className="form-label">
                                    Last Name
                                </label>

                                <input
                                    id="last_name"
                                    name="last_name"
                                    type="text"
                                    className="form-control"
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    autoComplete="family-name"
                                    required
                                />
                            </div>

                        </div>

                        {/* Username. */}
                        <div className="mb-3">
                            <label htmlFor="register_username" className="form-label">
                                Username
                            </label>

                            <input
                                id="register_username"
                                name="username"
                                type="text"
                                className="form-control"
                                value={formData.username}
                                onChange={handleChange}
                                autoComplete="username"
                                required
                            />
                        </div>

                        {/* Email address. */}
                        <div className="mb-3">
                            <label htmlFor="register_email" className="form-label">
                                Email Address
                            </label>

                            <input
                                id="register_email"
                                name="email"
                                type="email"
                                className="form-control"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                            />
                        </div>

                        {/* Optional phone number. */}
                        <div className="mb-3">
                            <label htmlFor="phone_number" className="form-label">
                                Phone Number (Optional)
                            </label>

                            <input
                                id="phone_number"
                                name="phone_number"
                                type="tel"
                                className="form-control"
                                placeholder="+254..."
                                value={formData.phone_number}
                                onChange={handleChange}
                                autoComplete="tel"
                            />
                        </div>

                        {/* Password. */}
                        <div className="mb-3">
                            <label htmlFor="register_password" className="form-label">
                                Password
                            </label>

                            <input
                                id="register_password"
                                name="password"
                                type="password"
                                className="form-control"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        {/* Password confirmation. */}
                        <div className="mb-4">
                            <label htmlFor="confirm_password" className="form-label">
                                Confirm Password
                            </label>

                            <input
                                id="confirm_password"
                                name="confirmPassword"
                                type="password"
                                className="form-control"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        {/* Submit registration. */}
                        <button
                            type="submit"
                            className="btn login-button w-100 py-2"
                            disabled={loading || Boolean(success)}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                    </form>

                    {/* Return to the existing login page. */}
                    <p className="text-center small mt-4 mb-0">
                        Already have an account?{' '}
                        <button
                            type="button"
                            className="btn btn-link btn-sm p-0 text-decoration-none"
                            onClick={onBackToLogin}
                        >
                            Sign In
                        </button>
                    </p>

                    <p className="text-center text-secondary small mt-3 mb-0">
                        MtaaSmart AI · Community Reporting System
                    </p>

                </div>
            </div>
        </div>
    )
}

export default CitizenRegistration
