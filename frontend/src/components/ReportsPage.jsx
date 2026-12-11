
// Import React hooks for managing component state and API effects.
import { useState, useEffect } from 'react'

// Import the shared Axios client.
// It automatically attaches the logged-in user's JWT token.
import api from '../api/axios'

// Import jsPDF to create downloadable PDF documents.
import { jsPDF } from 'jspdf'

// Import the AutoTable plugin to create tables inside PDF documents.
import autoTable from 'jspdf-autotable'

// Import chart components from Recharts.
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LineChart,
    Line,
} from 'recharts'


// Displays system-wide complaint statistics for administrators.
function ReportsPage() {

    // Store the statistics returned by the Django Reports API.
    const [reports, setReports] = useState(null)

    // Track whether the API request is still running.
    const [loading, setLoading] = useState(true)

    // Store any error returned by the API.
    const [error, setError] = useState('')


    // Store the beginning of the selected reporting period.
    const [startDate, setStartDate] = useState('')

    // Store the end of the selected reporting period.
    const [endDate, setEndDate] = useState('')


    // Retrieve report statistics when the component loads.
    useEffect(() => {

        // Define an asynchronous function to fetch the reports.
        const fetchReports = async () => {
            try {

                // Show loading state and clear previous errors.
                setLoading(true)
                setError('')

                // Request statistics from the Django Reports endpoint using the selected date range.
                const response = await api.get('/reports/', {
                    params: {
                        start_date: startDate || undefined,
                        end_date: endDate || undefined,
                    },
                })

                // Save the returned statistics in component state.
                setReports(response.data)

            } catch (err) {

                // Display the error returned by the backend.
                setError(
                    err.response?.data?.detail ||
                    'Unable to load reports. Please try again.'
                )

            } finally {

                // Stop displaying the loading message.
                setLoading(false)
            }
        }

        // Execute the API request.
        fetchReports()

    }, [startDate, endDate]) // Re-run the effect when the reporting period changes.




    // Display an error if the API request fails.
    if (error) {
        return (
            <div className="container-fluid">
                <h4>Reports</h4>

                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        )
    }


    // Display a message if no report data was returned.
    if (!reports) {
        return <p>No report data available.</p>
    }


    // Convert status values into readable labels.
    const formatLabel = (value) => {
        return value
            .replaceAll('_', ' ')
            .toLowerCase()
            .replace(/\b\w/g, letter => letter.toUpperCase())
    }


    // Export the currently displayed report statistics as a CSV file.
    const exportReportsToCSV = () => {

        // Create the CSV headings and rows.
        const csvRows = [
            ['MtaaSmart Complaint Reports'],
            ['Report Period', startDate || 'All dates', endDate || 'All dates'],
            [],
            ['Summary Statistics'],
            ['Metric', 'Total'],
            ['Total Complaints', reports.total_complaints],
            ['Resolved Complaints', reports.resolved_complaints],
            ['Unresolved Complaints', reports.unresolved_complaints],
            ['AI Classified Complaints', reports.ai_classified_complaints],
            ['Complaints with AI Confidence Scores', reports.ai_confidence_available],
            [],
            ['Complaints by Status'],
            ['Status', 'Total'],
            ...reports.status_breakdown.map(item => [
                formatLabel(item.status),
                item.total
            ]),
            [],
            ['Complaints by Category'],
            ['Category', 'Total'],
            ...reports.category_breakdown.map(item => [
                formatLabel(item.category),
                item.total
            ]),
            [],
            ['Complaints by Department'],
            ['Department', 'Total'],
            ...reports.department_breakdown.map(item => [
                item.department__name,
                item.total
            ]),
        ]

        // Convert each row into valid CSV text.
        const csvContent = csvRows
            .map(row =>
                row.map(value =>
                    `"${String(value ?? '').replaceAll('"', '""')}"`
                ).join(',')
            )
            .join('\n')

        // Create a downloadable CSV file.
        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        )

        // Generate a temporary download URL.
        const url = URL.createObjectURL(blob)

        // Create a temporary download link.
        const link = document.createElement('a')
        link.href = url
        link.download = 'mtaasmart-complaint-reports.csv'

        // Start the download.
        link.click()

        // Release the temporary URL.
        URL.revokeObjectURL(url)
    }



    // Export the currently displayed report statistics as a PDF document.
    const exportReportsToPDF = () => {

        // Create a new PDF document.
        const doc = new jsPDF()

        // Get the current date and time when the PDF is generated.
        const generatedAt = new Date().toLocaleString()

        // Add the report title.
        doc.setFontSize(18)
        doc.text('MtaaSmart Complaint Reports', 14, 20)


        // Add the reporting period.
        doc.setFontSize(10)
        doc.text(
            `Report Period: ${startDate || 'All dates'} to ${endDate || 'All dates'}`,
            14,
            30
        )

        // Add the date and time when this report was generated.
        doc.text(
            `Generated: ${generatedAt}`,
            14,
            36
        )


        // Add summary statistics as a table.
        autoTable(doc, {
            startY: 38,
            head: [['Summary Statistics', 'Total']],
            body: [
                ['Total Complaints', reports.total_complaints],
                ['Resolved Complaints', reports.resolved_complaints],
                ['Unresolved Complaints', reports.unresolved_complaints],
                ['AI Classified Complaints', reports.ai_classified_complaints],
                ['Complaints with AI Confidence Scores', reports.ai_confidence_available],
            ],
        })

        // Add complaint status breakdown.
        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 10,
            head: [['Complaints by Status', 'Total']],
            body: reports.status_breakdown.map(item => [
                formatLabel(item.status),
                item.total,
            ]),
        })

        // Add complaint category breakdown.
        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 10,
            head: [['Complaints by Category', 'Total']],
            body: reports.category_breakdown.map(item => [
                formatLabel(item.category),
                item.total,
            ]),
        })

        // Add department breakdown.
        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 10,
            head: [['Complaints by Department', 'Total']],
            body: reports.department_breakdown.map(item => [
                item.department__name,
                item.total,
            ]),
        })


        // Get the total number of pages in the PDF.
        const pageCount = doc.internal.getNumberOfPages()

        // Add a footer to every page.
        for (let page = 1; page <= pageCount; page++) {

            // Select the page being updated.
            doc.setPage(page)

            // Set a small font for the footer.
            doc.setFontSize(9)

            // Add the administrative report label.
            doc.text(
                'MtaaSmart | Community Complaint Management System',
                14,
                doc.internal.pageSize.getHeight() - 10
            )

            // Add the current page number.
            doc.text(
                `Page ${page} of ${pageCount}`,
                doc.internal.pageSize.getWidth() - 14,
                doc.internal.pageSize.getHeight() - 10,
                { align: 'right' }
            )
        }

        // Save the completed PDF.
        doc.save('mtaasmart-complaint-reports.pdf')


        // Save the PDF document to the user's computer.
        doc.save('mtaasmart-complaint-reports.pdf')
    }



    // Prepare monthly complaint data for the trend chart.
    const monthlyChartData = reports.monthly_trend.map((item) => ({
        // Convert the API date into a readable month and year.
        month: new Date(item.month).toLocaleDateString('en', {
            month: 'short',
            year: 'numeric',
        }),

        // Use the complaint total returned by Django.
        complaints: item.total,
    }))

    // Prepare complaint status data for the doughnut chart.
    const statusChartData = reports.status_breakdown.map((item) => ({
        // Convert status codes into readable labels.
        name: formatLabel(item.status),

        // Use the actual complaint count returned by Django.
        value: item.total,
    }))


    // Prepare complaint category data for the bar chart.
    const categoryChartData = reports.category_breakdown.map((item) => ({
        // Convert category codes into readable labels.
        category: formatLabel(item.category),

        // Use the actual complaint count returned by Django.
        complaints: item.total,
    }))


    // Prepare department data for the performance chart.
    const departmentChartData = reports.department_breakdown.map((item) => ({
        // Use the department's full name.
        department: item.department__name,

        // Use the actual complaint count.
        complaints: item.total,
    }))



    return (
        <div className="container-fluid">

            {/* Reports page heading */}
            <div className="mb-4">
                <h4>Reports</h4>
                <p className="text-muted">
                    Overview of community complaints and system performance.
                </p>
            </div>

            {/* Reporting period date filters */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">

                    <h5 className="mb-3">Filter Reports by Date</h5>

                    <div className="row g-3 align-items-end">

                        {/* Start date selector */}
                        <div className="col-md-4">
                            <label htmlFor="startDate" className="form-label">
                                Start Date
                            </label>

                            <input
                                type="date"
                                id="startDate"
                                className="form-control"
                                value={startDate}
                                max={endDate || undefined}
                                onChange={(event) => setStartDate(event.target.value)}
                            />
                        </div>

                        {/* End date selector */}
                        <div className="col-md-4">
                            <label htmlFor="endDate" className="form-label">
                                End Date
                            </label>

                            <input
                                type="date"
                                id="endDate"
                                className="form-control"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={(event) => setEndDate(event.target.value)}
                            />
                        </div>


                        {/* Date filter actions */}
                        <div className="col-md-4 d-flex gap-2">

                            {/* Clear selected date filters */}
                            <button
                                type="button"
                                className="btn btn-outline-secondary flex-fill"
                                onClick={() => {
                                    setStartDate('')
                                    setEndDate('')
                                }}
                            >
                                Clear Filters
                            </button>

                            {/* Download the currently displayed reports as CSV */}
                            <button
                                type="button"
                                className="btn btn-success flex-fill"
                                onClick={exportReportsToCSV}
                                disabled={loading || !reports}
                            >
                                <i className="bi bi-download me-2"></i>
                                Export CSV
                            </button>


                            {/* Download the currently displayed reports as PDF */}
                            <button
                                type="button"
                                className="btn btn-danger flex-fill"
                                onClick={exportReportsToPDF}
                                disabled={loading || !reports}
                            >
                                <i className="bi bi-file-earmark-pdf me-2"></i>
                                Export PDF
                            </button>


                        </div>

                    </div>
                </div>

                {/* Show a small message while filtered reports are loading. */}
                {loading && (
                    <p className="text-muted small mb-3">
                        Updating reports...
                    </p>
                )}
            </div>


            {/* Summary statistics */}
            <div className="row g-3 mb-4">

                {/* Total complaints */}
                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <h6 className="text-muted">Total Complaints</h6>
                            <h3>{reports.total_complaints}</h3>
                        </div>
                    </div>
                </div>


                {/* Resolved complaints */}
                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <h6 className="text-muted">Resolved Complaints</h6>
                            <h3 className="text-success">
                                {reports.resolved_complaints}
                            </h3>
                        </div>
                    </div>
                </div>


                {/* Unresolved complaints */}
                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <h6 className="text-muted">Unresolved Complaints</h6>
                            <h3 className="text-warning">
                                {reports.unresolved_complaints}
                            </h3>
                        </div>
                    </div>
                </div>


                {/* AI classified complaints */}
                <div className="col-md-6 col-xl-3">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <h6 className="text-muted">AI Classified</h6>
                            <h3 className="text-primary">
                                {reports.ai_classified_complaints}
                            </h3>
                        </div>
                    </div>
                </div>

            </div>


            {/* Complaint breakdown sections */}
            <div className="row g-4">


                {/* Status breakdown - display numerical totals only */}
                <div className="col-lg-6">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">

                            <h5 className="mb-3">Complaints by Status</h5>

                            {reports.status_breakdown.length === 0 ? (
                                <p className="text-muted">No status data available.</p>
                            ) : (
                                reports.status_breakdown.map((item) => (
                                    <div
                                        key={item.status}
                                        className="d-flex justify-content-between border-bottom py-2"
                                    >
                                        <span>{formatLabel(item.status)}</span>
                                        <strong>{item.total}</strong>
                                    </div>
                                ))
                            )}

                        </div>
                    </div>
                </div>



                {/* Category breakdown */}
                <div className="col-lg-6">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">

                            <h5 className="mb-3">Complaints by Category</h5>

                            {reports.category_breakdown.length === 0 ? (
                                <p className="text-muted">No category data available.</p>
                            ) : (
                                reports.category_breakdown.map((item) => (
                                    <div
                                        key={item.category}
                                        className="d-flex justify-content-between border-bottom py-2"
                                    >
                                        <span>{formatLabel(item.category)}</span>
                                        <strong>{item.total}</strong>
                                    </div>
                                ))
                            )}

                        </div>
                    </div>
                </div>



                {/* Department breakdown */}
                <div className="col-lg-6">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">

                            <h5 className="mb-3">Complaints by Department</h5>

                            {reports.department_breakdown.length === 0 ? (
                                <p className="text-muted">
                                    No department data available.
                                </p>
                            ) : (
                                reports.department_breakdown.map((item) => (
                                    <div
                                        key={item.department__name}
                                        className="d-flex justify-content-between border-bottom py-2"
                                    >
                                        <span>{item.department__name}</span>
                                        <strong>{item.total}</strong>
                                    </div>
                                ))
                            )}

                        </div>
                    </div>
                </div>


                {/* AI classification summary */}
                <div className="col-lg-6">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">

                            <h5 className="mb-3">AI Classification Insights</h5>

                            <div className="d-flex justify-content-between border-bottom py-2">
                                <span>AI Classified Complaints</span>
                                <strong>{reports.ai_classified_complaints}</strong>
                            </div>

                            <div className="d-flex justify-content-between py-2">
                                <span>Complaints with AI Confidence Scores</span>
                                <strong>{reports.ai_confidence_available}</strong>
                            </div>

                        </div>
                    </div>
                </div>

            </div>



            {/* Monthly trend and status charts displayed side by side */}
            <div className="row g-4 mt-2">

                {/* Monthly complaint submission trend */}
                <div className="col-lg-7">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">

                            <h5 className="mb-3">
                                Monthly Complaint Submission Trend
                            </h5>

                            {monthlyChartData.length === 0 ? (
                                <p className="text-muted">
                                    No monthly complaint data available yet.
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={320}>
                                    <LineChart data={monthlyChartData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="month" />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />
                                        <Legend />

                                        <Line
                                            type="monotone"
                                            dataKey="complaints"
                                            name="Complaints Submitted"
                                            stroke="#0d6efd"
                                            strokeWidth={3}
                                            activeDot={{ r: 7 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}

                        </div>
                    </div>
                </div>

                {/* Complaint status doughnut chart */}
                <div className="col-lg-5">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">

                            <h5 className="mb-3">
                                Complaints by Status
                            </h5>

                            {statusChartData.length === 0 ? (
                                <p className="text-muted">
                                    No status data available.
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={320}>
                                    <PieChart>
                                        <Pie
                                            data={statusChartData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={65}
                                            outerRadius={100}
                                            paddingAngle={4}
                                            label
                                        >
                                            {statusChartData.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={['#0d6efd', '#198754', '#ffc107', '#dc3545', '#6f42c1'][index % 5]}
                                                />
                                            ))}
                                        </Pie>

                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            )}

                        </div>
                    </div>
                </div>

            </div>




            {/* Complaints by category bar chart */}
            <div className="row g-4 mt-4">
                <div className="col-12">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            <h5 className="mb-3">
                                Complaints by Category
                            </h5>

                            {categoryChartData.length === 0 ? (
                                <p className="text-muted">
                                    No category data available.
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={320}>
                                    <BarChart data={categoryChartData}>

                                        <CartesianGrid strokeDasharray="3 3" />

                                        <XAxis dataKey="category" />

                                        <YAxis allowDecimals={false} />

                                        <Tooltip />

                                        <Legend />

                                        <Bar
                                            dataKey="complaints"
                                            name="Total Complaints"
                                            fill="#0d6efd"
                                            radius={[6, 6, 0, 0]}
                                        />

                                    </BarChart>
                                </ResponsiveContainer>
                            )}

                        </div>
                    </div>
                </div>
            </div>



            {/* Department complaint workload chart */}
            <div className="row g-4 mt-4">
                <div className="col-12">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            <h5 className="mb-3">
                                Department Complaint Workload
                            </h5>

                            {departmentChartData.length === 0 ? (
                                <p className="text-muted">
                                    No department data available.
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={350}>
                                    <BarChart
                                        data={departmentChartData}
                                        layout="vertical"
                                        margin={{ left: 30, right: 20 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" />

                                        <XAxis type="number" allowDecimals={false} />

                                        <YAxis
                                            type="category"
                                            dataKey="department"
                                            width={220}
                                            tick={{ fontSize: 12 }}
                                        />

                                        <Tooltip />
                                        <Legend />

                                        <Bar
                                            dataKey="complaints"
                                            name="Total Complaints"
                                            fill="#198754"
                                            radius={[0, 6, 6, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}

                        </div>
                    </div>
                </div>
            </div>







        </div>
    )
}


// Make the Reports page available to the main React application.
export default ReportsPage
