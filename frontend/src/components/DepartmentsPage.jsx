
import { useState, useEffect } from 'react'
import api from '../api/axios'

// Displays departments retrieved from the Django backend.
function DepartmentsPage() {
    const [departments, setDepartments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Retrieve departments when the page loads.
    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await api.get('/departments/')
                const data = response.data

                setDepartments(data.results || data)
            } catch (err) {
                console.error('Error fetching departments:', err)
                setError('Unable to load departments. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchDepartments()
    }, [])

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3>Department Management</h3>
                    <p className="text-muted">
                        View and manage community service departments.
                    </p>
                </div>
            </div>

            {loading && (
                <p className="text-muted">Loading departments...</p>
            )}

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {!loading && !error && (
                <>
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h6 className="text-muted">Total Departments</h6>
                            <h3>{departments.length}</h3>
                        </div>
                    </div>

                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="mb-3">All Departments</h5>

                            {departments.length === 0 ? (
                                <p className="text-muted">
                                    No departments found.
                                </p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead>
                                            <tr>
                                                <th></th>
                                                <th>Department Name</th>
                                                <th>Department Code</th>
                                                <th>Description</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {departments.map((department, index) => (
                                                <tr key={department.id}>
                                                    <td>{index + 1}</td>
                                                    <td>{department.name}</td>
                                                    {/* Display the department type as its unique category code. */}
                                                    <td>{department.department_type}</td>

                                                    <td>
                                                        {department.description || 'N/A'}
                                                    </td>
                                                    <td>
                                                        <span
                                                            className={`badge ${department.is_active
                                                                    ? 'bg-success'
                                                                    : 'bg-secondary'
                                                                }`}
                                                        >
                                                            {department.is_active ? 'Active' : 'Inactive'}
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
                </>
            )}
        </div>
    )
}

export default DepartmentsPage
