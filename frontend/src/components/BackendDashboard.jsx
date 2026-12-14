
import { useEffect, useState } from 'react'

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend
} from 'recharts'

import api from '../api/axios'
import './BackendDashboard.css'

// Return the appropriate CSS class for each system health status.
function getHealthStatusClass(status) {

    switch (status?.toLowerCase()) {

        case 'healthy':
            return 'is-healthy'

        case 'degraded':
            return 'is-degraded'

        case 'unavailable':
            return 'is-unavailable'

        default:
            return 'is-unknown'
    }
}

function BackendDashboard({ user, onLogout, onBack }) {

    // Store the reporting information returned by Django.
    const [report, setReport] = useState(null)

    // Store the actual system health information from Django.
    const [health, setHealth] = useState(null)

    // Track system health check loading.
    const [healthLoading, setHealthLoading] = useState(false)

    // Track system health check errors.
    const [healthError, setHealthError] = useState('')

    // Store records retrieved from the backend.
    const [complaints, setComplaints] = useState([])
    const [users, setUsers] = useState([])
    const [assignments, setAssignments] = useState([])
    const [departments, setDepartments] = useState([])

    // Track loading and API errors.
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Track the currently selected backend dashboard section.
    const [activeSection, setActiveSection] = useState('Overview')


    // Prepare complaint status data for the bar chart.
    const statusChartData = (report?.status_breakdown || []).map(item => ({
        name: item.status.replaceAll('_', ' '),
        total: item.total
    }))


    // Prepare complaint category data for the pie chart.
    const categoryChartData = (report?.category_breakdown || []).map(item => ({
        name: item.category,
        total: item.total
    }))


    // Prepare monthly complaint data for the trend chart.
    const monthlyChartData = (report?.monthly_trend || []).map(item => ({
        month: new Date(item.month).toLocaleDateString('en', {
            month: 'short',
            year: 'numeric'
        }),
        total: item.total
    }))


    // Prepare department performance data for the bar chart.
    const departmentChartData = (report?.department_breakdown || []).map(item => ({
        name: item.department__name,
        total: item.total
    }))


    // Prepare the five most recently submitted complaints.
    const recentComplaints = [...complaints]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5)


    // Prepare the five most recently created assignments.
    const recentAssignments = [...assignments]
        .sort((a, b) => new Date(b.assigned_at) - new Date(a.assigned_at))
        .slice(0, 5)


    // Prepare the five most recently registered user accounts.
    const recentUsers = [...users]
        .sort((a, b) => new Date(b.date_joined) - new Date(a.date_joined))
        .slice(0, 5)



    // Prepare the five most recent complaints with AI analysis results.
    const recentAIActivity = [...complaints]
        .filter(complaint =>
            complaint.ai_suggested_category ||
            complaint.ai_image_category
        )
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5)


    // Format AI scores as percentages for display.
    function formatAIScore(score) {
        if (score === null || score === undefined || score === '') {
            return 'Not available'
        }

        return `${(Number(score) * 100).toFixed(2)}%`
    }



    // Format dates consistently for the activity feeds.
    function formatActivityDate(dateValue) {
        if (!dateValue) return 'Date unavailable'

        return new Date(dateValue).toLocaleString()
    }



    // Load real application data from the Django API.
    async function loadDashboardData() {

        setLoading(true)
        setError('')

        try {

            const [
                reportResponse,
                complaintsResponse,
                usersResponse,
                assignmentsResponse,
                departmentsResponse
            ] = await Promise.all([

                api.get('/reports/'),
                api.get('/complaints/'),
                api.get('/users/'),
                api.get('/assignments/'),
                api.get('/departments/')

            ])


            // Save reporting information.
            setReport(reportResponse.data)


            // Save complaint records.
            setComplaints(
                Array.isArray(complaintsResponse.data)
                    ? complaintsResponse.data
                    : complaintsResponse.data.results || []
            )


            // Save registered users.
            setUsers(
                Array.isArray(usersResponse.data)
                    ? usersResponse.data
                    : usersResponse.data.results || []
            )


            // Save assignment records.
            setAssignments(
                Array.isArray(assignmentsResponse.data)
                    ? assignmentsResponse.data
                    : assignmentsResponse.data.results || []
            )


            // Save department records.
            setDepartments(
                Array.isArray(departmentsResponse.data)
                    ? departmentsResponse.data
                    : departmentsResponse.data.results || []
            )

        } catch (err) {

            // Log the error for development troubleshooting.
            console.error('Dashboard data loading failed:', err)

            // Display a meaningful error message.
            setError(
                err.response?.data?.detail ||
                'Unable to load dashboard information. Please try again.'
            )

        } finally {

            // Stop the loading indicator.
            setLoading(false)

        }
    }


    // Retrieve actual system health information from Django.
    async function loadSystemHealth() {

        setHealthLoading(true)
        setHealthError('')

        try {

            // Call the Django health-check endpoint.
            const response = await api.get('/health/')

            // Store the returned API and database statuses.
            setHealth(response.data)

        } catch (err) {

            // Preserve the health information if Django returns HTTP 503.
            if (err.response?.data) {
                setHealth(err.response.data)
            } else {

                // Handle cases where the backend cannot be reached.
                setHealth(null)
            }

            setHealthError(
                err.response?.data?.detail ||
                'Unable to contact the backend health-check endpoint.'
            )

            console.error('System health check failed:', err)

        } finally {

            setHealthLoading(false)

        }
    }



    // Load dashboard information when the component opens.
    useEffect(() => {
        loadDashboardData()
        loadSystemHealth()
    }, [])


    return (

        <div className="backend-dashboard-layout">

            {/* Sidebar navigation. */}
            <aside className="backend-sidebar">

                <div className="backend-sidebar-brand">
                    <h2>MtaaSmart AI</h2>
                    <p>BACKEND MANAGEMENT</p>
                </div>

                <nav className="backend-sidebar-nav">

                    <button
                        className={activeSection === 'Overview' ? 'active' : ''}
                        onClick={() => setActiveSection('Overview')}
                    >
                        Overview
                    </button>

                    <button
                        className={activeSection === 'Complaint Analytics' ? 'active' : ''}
                        onClick={() => setActiveSection('Complaint Analytics')}
                    >
                        Complaint Analytics
                    </button>

                    <button
                        className={activeSection === 'Backend Operations' ? 'active' : ''}
                        onClick={() => setActiveSection('Backend Operations')}
                    >
                        Backend Operations
                    </button>

                    <button
                        className={activeSection === 'AI Monitoring' ? 'active' : ''}
                        onClick={() => setActiveSection('AI Monitoring')}
                    >
                        AI Monitoring
                    </button>

                    <button
                        className={activeSection === 'Backend Data' ? 'active' : ''}
                        onClick={() => setActiveSection('Backend Data')}
                    >
                        Backend Data
                    </button>

                </nav>

            </aside>

            {/* Main dashboard content. */}
            <main className="backend-dashboard">

                {/* Dashboard header. */}
                <header className="backend-dashboard-header">

                    <div>

                        <p className="backend-eyebrow">
                            MTAASMART AI · SYSTEM OVERVIEW
                        </p>

                        <h1>Backend Management Dashboard</h1>

                        <p>
                            Monitor application records, operations and AI reporting.
                        </p>

                    </div>


                    {/* Dashboard action buttons. */}
                    <div className="backend-header-actions">

                        <button onClick={loadDashboardData}>
                            Refresh Data
                        </button>

                        <button onClick={onBack}>
                            Main Dashboard
                        </button>

                        <button onClick={onLogout}>
                            Sign Out
                        </button>

                    </div>

                </header>


                {/* Administrator welcome section. */}
                <section className="backend-welcome">

                    <div>

                        <h2>
                            Welcome, {
                                user?.first_name ||
                                user?.username ||
                                'Administrator'
                            }
                        </h2>

                        <p>
                            Live information retrieved from the MtaaSmart AI backend.
                        </p>

                    </div>

                    <span>Administrator access</span>

                </section>


                {/* Display API errors when they occur. */}
                {error && (

                    <div className="backend-error" role="alert">
                        {error}
                    </div>

                )}


                {/* Display loading message while retrieving data. */}
                {loading ? (

                    <div className="backend-loading">
                        Loading backend information...
                    </div>

                ) : (

                    <>
                        {activeSection === 'Overview' && (
                            <>

                                {/* Dashboard statistics. */}
                                <section className="backend-stat-grid">

                                    <article className="backend-stat-card">

                                        <span>Total Complaints</span>

                                        <strong>
                                            {report?.total_complaints ?? complaints.length}
                                        </strong>

                                    </article>


                                    <article className="backend-stat-card">

                                        <span>Resolved Complaints</span>

                                        <strong>
                                            {report?.resolved_complaints ?? 0}
                                        </strong>

                                    </article>


                                    <article className="backend-stat-card">

                                        <span>Registered Users</span>

                                        <strong>
                                            {users.length}
                                        </strong>

                                    </article>


                                    <article className="backend-stat-card">

                                        <span>Assignments</span>

                                        <strong>
                                            {assignments.length}
                                        </strong>

                                    </article>


                                    <article className="backend-stat-card">

                                        <span>Departments</span>

                                        <strong>
                                            {departments.length}
                                        </strong>

                                    </article>


                                    <article className="backend-stat-card">

                                        <span>AI Classified</span>

                                        <strong>
                                            {report?.ai_classified_complaints ?? 0}
                                        </strong>

                                    </article>

                                </section>


                                {/* Actual backend system health information. */}
                                <section className="backend-section backend-health-section">

                                    <div className="backend-health-heading">

                                        <div>
                                            <h2>System Health</h2>
                                            <p>
                                                Live availability checks for the Django backend and database.
                                            </p>
                                        </div>

                                        <button
                                            onClick={loadSystemHealth}
                                            disabled={healthLoading}
                                        >
                                            {healthLoading ? 'Checking...' : 'Check Again'}
                                        </button>

                                    </div>


                                    {healthError && (
                                        <div className="backend-error" role="alert">
                                            {healthError}
                                        </div>
                                    )}


                                    <div className="backend-health-grid">

                                        {/* Overall application health. */}
                                        <article className="backend-health-card">

                                            <span>Overall System</span>

                                            <strong className={getHealthStatusClass(health?.status)}>
                                                {healthLoading && !health
                                                    ? 'Checking...'
                                                    : health?.status?.toUpperCase() || 'UNKNOWN'}
                                            </strong>

                                        </article>


                                        {/* Django API availability. */}
                                        <article className="backend-health-card">

                                            <span>Django API</span>

                                            <strong className={getHealthStatusClass(health?.api)}>
                                                {health?.api?.toUpperCase() || 'UNKNOWN'}
                                            </strong>

                                        </article>


                                        {/* PostgreSQL database availability. */}
                                        <article className="backend-health-card">

                                            <span>PostgreSQL Database</span>

                                            <strong className={getHealthStatusClass(health?.database)}>
                                                {health?.database?.toUpperCase() || 'UNKNOWN'}
                                            </strong>

                                        </article>

                                    </div>


                                    <p className="backend-health-time">
                                        Last checked:{' '}
                                        {health?.checked_at
                                            ? new Date(health.checked_at).toLocaleString()
                                            : 'Not checked yet'}
                                    </p>

                                </section>

                            </>
                        )}


                        {activeSection === 'Complaint Analytics' && (
                            <>


                                {/* Visual reporting charts using live Django API data. */}
                                <section className="backend-charts-section">

                                    <div className="backend-section-heading">

                                        <h2>Complaint Analytics</h2>

                                        <p>
                                            Visual insights generated from actual complaint records.
                                        </p>

                                    </div>


                                    {/* Chart 1: Complaints by status. */}
                                    <div className="backend-chart-card">

                                        <h3>Complaints by Status</h3>

                                        <ResponsiveContainer width="100%" height={300}>

                                            <BarChart data={statusChartData}>

                                                <CartesianGrid strokeDasharray="3 3" />

                                                <XAxis dataKey="name" />

                                                <YAxis allowDecimals={false} />

                                                <Tooltip />

                                                <Bar
                                                    dataKey="total"
                                                    name="Complaints"
                                                    fill="#2563eb"
                                                />

                                            </BarChart>

                                        </ResponsiveContainer>

                                    </div>



                                    {/* Chart 2: Complaints by category. */}
                                    <div className="backend-chart-card">

                                        <h3>Complaints by Category</h3>

                                        <ResponsiveContainer width="100%" height={300}>

                                            <PieChart>

                                                <Pie
                                                    data={categoryChartData}
                                                    dataKey="total"
                                                    nameKey="name"
                                                    cx="50%"
                                                    cy="50%"
                                                    outerRadius={100}
                                                    label
                                                >

                                                    {categoryChartData.map((entry, index) => (

                                                        <Cell
                                                            key={`category-${index}`}
                                                            fill={[
                                                                '#2563eb',
                                                                '#16a34a',
                                                                '#f59e0b',
                                                                '#9333ea',
                                                                '#0891b2',
                                                                '#dc2626'
                                                            ][index % 6]}
                                                        />

                                                    ))}

                                                </Pie>

                                                <Tooltip />

                                                <Legend />

                                            </PieChart>

                                        </ResponsiveContainer>

                                    </div>



                                    {/* Chart 3: Monthly complaint trend. */}
                                    <div className="backend-chart-card">

                                        <h3>Monthly Complaint Trend</h3>

                                        <ResponsiveContainer width="100%" height={300}>

                                            <LineChart data={monthlyChartData}>

                                                <CartesianGrid strokeDasharray="3 3" />

                                                <XAxis dataKey="month" />

                                                <YAxis allowDecimals={false} />

                                                <Tooltip />

                                                <Legend />

                                                <Line
                                                    type="monotone"
                                                    dataKey="total"
                                                    name="Complaints"
                                                    stroke="#16a34a"
                                                    strokeWidth={3}
                                                />

                                            </LineChart>

                                        </ResponsiveContainer>

                                    </div>



                                    {/* Chart 4: Department performance. */}
                                    <div className="backend-chart-card">

                                        <h3>Department Performance</h3>

                                        <ResponsiveContainer width="100%" height={350}>

                                            <BarChart
                                                data={departmentChartData}
                                                layout="vertical"
                                                margin={{ left: 20, right: 30 }}
                                            >

                                                <CartesianGrid strokeDasharray="3 3" />

                                                <XAxis
                                                    type="number"
                                                    allowDecimals={false}
                                                />

                                                <YAxis
                                                    type="category"
                                                    dataKey="name"
                                                    width={190}
                                                    tick={{ fontSize: 11 }}
                                                />

                                                <Tooltip />

                                                <Bar
                                                    dataKey="total"
                                                    name="Complaints"
                                                    fill="#0891b2"
                                                />

                                            </BarChart>

                                        </ResponsiveContainer>

                                    </div>

                                </section>

                            </>
                        )}

                        {activeSection === 'Backend Operations' && (
                            <>


                                {/* Backend operations monitor. */}
                                <section className="backend-section backend-operations-section">

                                    <div className="backend-section-heading">

                                        <h2>Backend Operations Monitor</h2>

                                        <p>
                                            Recent activity retrieved directly from the application database.
                                        </p>

                                    </div>


                                    <div className="backend-activity-grid">

                                        {/* Recent complaint activity. */}
                                        <article className="backend-activity-card">

                                            <h3>Recent Complaints</h3>

                                            {recentComplaints.length === 0 ? (

                                                <p>No complaint activity available.</p>

                                            ) : (

                                                recentComplaints.map(complaint => (

                                                    <div className="backend-activity-item" key={complaint.id}>

                                                        <strong>
                                                            #{complaint.id} · {complaint.title}
                                                        </strong>

                                                        <span>
                                                            Category: {complaint.category}
                                                        </span>

                                                        <span>
                                                            Status: {complaint.status_label || complaint.status}
                                                        </span>

                                                        <span>
                                                            Reported by: {complaint.reported_by_username || 'Unknown'}
                                                        </span>

                                                        <small>
                                                            {formatActivityDate(complaint.created_at)}
                                                        </small>

                                                    </div>

                                                ))

                                            )}

                                        </article>


                                        {/* Recent assignment activity. */}
                                        <article className="backend-activity-card">

                                            <h3>Recent Assignments</h3>

                                            {recentAssignments.length === 0 ? (

                                                <p>No assignment activity available.</p>

                                            ) : (

                                                recentAssignments.map(assignment => (

                                                    <div className="backend-activity-item" key={assignment.id}>

                                                        <strong>
                                                            Assignment #{assignment.id}
                                                        </strong>

                                                        <span>
                                                            Complaint: {assignment.complaint_title || 'Unknown'}
                                                        </span>

                                                        <span>
                                                            Assigned to: {assignment.assigned_to_username || 'Unknown'}
                                                        </span>

                                                        <span>
                                                            Status: {assignment.status_label || assignment.status}
                                                        </span>

                                                        <small>
                                                            {formatActivityDate(assignment.assigned_at)}
                                                        </small>

                                                    </div>

                                                ))

                                            )}

                                        </article>


                                        {/* Recent user registration activity. */}
                                        <article className="backend-activity-card">

                                            <h3>Recent User Registrations</h3>

                                            {recentUsers.length === 0 ? (

                                                <p>No user registrations available.</p>

                                            ) : (

                                                recentUsers.map(account => (

                                                    <div className="backend-activity-item" key={account.id}>

                                                        <strong>
                                                            {`${account.first_name || ''} ${account.last_name || ''}`.trim()
                                                                || account.username}
                                                        </strong>

                                                        <span>
                                                            Username: {account.username}
                                                        </span>

                                                        <span>
                                                            Role: {account.role}
                                                        </span>

                                                        <span>
                                                            Account: {account.is_active ? 'Active' : 'Inactive'}
                                                        </span>

                                                        <small>
                                                            {formatActivityDate(account.date_joined)}
                                                        </small>

                                                    </div>

                                                ))

                                            )}

                                        </article>

                                    </div>

                                </section>

                            </>
                        )}

                        {activeSection === 'AI Monitoring' && (
                            <>



                                {/* AI classification and image recognition monitor. */}
                                <section className="backend-section backend-ai-section">

                                    <div className="backend-section-heading">

                                        <h2>AI Operations Monitor</h2>

                                        <p>
                                            Recent text classification and image recognition results from the AI services.
                                        </p>

                                    </div>


                                    <div className="backend-ai-grid">

                                        {recentAIActivity.length === 0 ? (

                                            <p>No AI classification activity is available.</p>

                                        ) : (

                                            recentAIActivity.map(complaint => (

                                                <article className="backend-ai-card" key={complaint.id}>

                                                    {/* Highlight complaints where AI predictions disagree with the recorded category. */}
                                                    {(
                                                        (complaint.ai_suggested_category &&
                                                            complaint.ai_suggested_category !== complaint.category) ||
                                                        (complaint.ai_image_category &&
                                                            complaint.ai_image_category !== complaint.category)
                                                    ) && (
                                                            <div className="backend-ai-review-alert">
                                                                <strong>Review Recommended</strong>
                                                                <span>
                                                                    One or more AI predictions differ from the recorded category.
                                                                </span>
                                                            </div>
                                                        )}

                                                    <div className="backend-ai-card-heading">

                                                        <strong>
                                                            Complaint #{complaint.id}
                                                        </strong>

                                                        <span>
                                                            {complaint.category}
                                                        </span>

                                                    </div>


                                                    <h3>{complaint.title}</h3>


                                                    {/* Text classification results. */}
                                                    <div className="backend-ai-result">

                                                        <h4>Text Classification</h4>

                                                        <p>
                                                            AI suggestion:{' '}
                                                            <strong>
                                                                {complaint.ai_suggested_category || 'Not available'}
                                                            </strong>
                                                        </p>

                                                        <p>
                                                            Confidence score:{' '}
                                                            <strong>
                                                                {formatAIScore(complaint.ai_confidence)}
                                                            </strong>
                                                        </p>

                                                        {complaint.ai_analysis_notes && (
                                                            <p className="backend-ai-notes">
                                                                {complaint.ai_analysis_notes}
                                                            </p>
                                                        )}

                                                    </div>


                                                    {/* Image recognition results. */}
                                                    <div className="backend-ai-result">

                                                        <h4>Image Recognition (CLIP)</h4>

                                                        <p>
                                                            AI suggestion:{' '}
                                                            <strong>
                                                                {complaint.ai_image_category || 'Not available'}
                                                            </strong>
                                                        </p>

                                                        <p>
                                                            Relative similarity score:{' '}
                                                            <strong>
                                                                {formatAIScore(complaint.ai_image_confidence)}
                                                            </strong>
                                                        </p>

                                                        {complaint.ai_image_analysis_notes && (
                                                            <p className="backend-ai-notes">
                                                                {complaint.ai_image_analysis_notes}
                                                            </p>
                                                        )}

                                                    </div>



                                                    {/* Compare recorded category with both AI predictions. */}
                                                    <div className="backend-ai-comparison">

                                                        <span>Recorded category:</span>
                                                        <strong>{complaint.category}</strong>

                                                        <span>Text AI agrees:</span>
                                                        <strong>
                                                            {complaint.ai_suggested_category
                                                                ? complaint.ai_suggested_category === complaint.category
                                                                    ? 'Yes'
                                                                    : 'No - review recommended'
                                                                : 'Not available'}
                                                        </strong>

                                                        <span>Image AI agrees:</span>
                                                        <strong>
                                                            {complaint.ai_image_category
                                                                ? complaint.ai_image_category === complaint.category
                                                                    ? 'Yes'
                                                                    : 'No - review recommended'
                                                                : 'Not available'}
                                                        </strong>

                                                    </div>


                                                    <small>
                                                        Submitted: {formatActivityDate(complaint.created_at)}
                                                    </small>

                                                </article>

                                            ))

                                        )}

                                    </div>

                                    <p className="backend-ai-disclaimer">
                                        Note: AI confidence and CLIP similarity scores are model outputs.
                                        They should not be interpreted as guaranteed probabilities of correctness.
                                    </p>

                                </section>

                            </>
                        )}


                        {activeSection === 'Backend Data' && (

                            <section className="backend-section">

                                <h2>Backend Data Overview</h2>

                                <p>
                                    The dashboard is connected to the existing Django REST API.
                                </p>

                                <div className="backend-data-summary">

                                    <p>
                                        Complaint records:{' '}
                                        <strong>{complaints.length}</strong>
                                    </p>

                                    <p>
                                        User accounts:{' '}
                                        <strong>{users.length}</strong>
                                    </p>

                                    <p>
                                        Assignment records:{' '}
                                        <strong>{assignments.length}</strong>
                                    </p>

                                    <p>
                                        Departments:{' '}
                                        <strong>{departments.length}</strong>
                                    </p>

                                    <p>
                                        AI confidence scores available:{' '}
                                        <strong>
                                            {report?.ai_confidence_available ?? 0}
                                        </strong>
                                    </p>

                                </div>

                            </section>

                        )}


                    </>

                )}


            </main>

        </div >

    )

}


export default BackendDashboard
