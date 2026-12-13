# MtaaSmart AI
## Comprehensive Technical Documentation and Development Log

**Project:** MtaaSmart AI – AI-Powered Community Problem Reporting, Monitoring and Resolution System

**Documentation Period:** 29 November – 13 December 2026

**Documentation Status:** Ongoing

**Developer:** Mary Awino Ondhidha

---

# 1. Project Overview

## 1.1 Introduction

MtaaSmart AI is an AI-powered community problem reporting, monitoring and resolution system designed to improve how residents report local problems and how responsible authorities manage and resolve them.

In many communities, problems such as water leakages, blocked drainage systems, damaged roads, poor waste management, faulty streetlights and environmental hazards are reported through informal communication channels. These methods can make it difficult to track complaints, identify responsible departments, monitor progress and maintain accountability.

MtaaSmart AI provides a centralised digital platform where citizens can submit complaints, monitor their progress and receive notifications about important updates.

Administrators can review complaints, manage departments, assign tasks to field staff, monitor resolution progress and access reports. Field staff can view their assignments, access complaint details and update the progress of assigned work.

The system also incorporates artificial intelligence to support complaint analysis. Its implemented AI capabilities include text-based complaint classification, image recognition, duplicate complaint detection and department recommendations.

The application is developed using Django and Django REST Framework for the backend, React for the frontend and PostgreSQL for database management.

The main objective is to improve communication, organisation, transparency and accountability in community problem management.

## 1.2 Problem Statement

Community problems affect residents' safety, health, convenience and quality of life.

Examples include:

- Broken or leaking water pipes.
- Blocked drainage systems.
- Potholes and damaged roads.
- Poor waste disposal.
- Faulty streetlights.
- Environmental hazards.
- Other public infrastructure problems.

In many communities, reporting and following up on these problems can be difficult because there is no centralised platform for managing the entire process.

Common challenges include:

1. **Fragmented reporting:** Residents may report problems through informal channels, making it difficult to maintain organised records.
2. **Limited complaint tracking:** Citizens may not know whether their complaints have been received, reviewed or assigned.
3. **Delayed response:** Complaints may take longer to reach the appropriate department.
4. **Unclear responsibility:** Without structured assignment management, it may be difficult to identify the staff responsible for handling an issue.
5. **Limited accountability:** Citizens may have little visibility into the progress of reported problems.
6. **Duplicate complaints:** The same community issue may be reported multiple times without an effective way to identify similar submissions.
7. **Limited reporting and monitoring:** Administrators may find it difficult to analyse complaint categories, statuses and resolution trends.

MtaaSmart AI addresses these challenges by providing a centralised complaint management platform with structured workflows, role-based access, notifications, reporting and AI-assisted analysis.

## 1.3 Project Objectives

The main objective of MtaaSmart AI is to develop a digital platform that improves community problem reporting, monitoring and resolution.

The specific objectives are:

1. Develop a centralised platform where citizens can report community problems.
2. Allow citizens to submit complaint descriptions and supporting images.
3. Provide complaint tracking so citizens can monitor the progress of their submissions.
4. Implement role-based access for citizens, administrators and field staff.
5. Enable administrators to review complaints and manage responsible departments.
6. Provide assignment management for distributing complaints to appropriate field staff.
7. Allow field staff to update the progress of assigned complaints.
8. Implement notifications to keep relevant users informed about complaint activities.
9. Provide dashboard statistics and reports to support complaint monitoring and administration.
10. Use AI to support complaint classification, image analysis, duplicate detection and department recommendations.

## 1.4 Main User Roles

MtaaSmart AI has three main application roles.

### A. Citizen

Citizens are the primary users who report community problems.

Their responsibilities and available functionality include:

- Creating an account and logging in.
- Submitting community complaints.
- Providing complaint descriptions and supporting images.
- Viewing submitted complaints.
- Tracking complaint status.
- Viewing complaint details and available AI analysis results.
- Receiving notifications about complaint progress.
- Viewing their complaint dashboard.

### B. Administrator

Administrators oversee complaint management and system operations.

Their responsibilities and available functionality include:

- Viewing dashboard statistics.
- Accessing submitted complaints.
- Reviewing complaints.
- Managing complaint statuses.
- Managing departments.
- Managing field staff.
- Assigning complaints to appropriate field staff.
- Monitoring assignment progress.
- Viewing notifications.
- Accessing reports and exporting report data.

### C. Field Staff

Field staff members handle complaints assigned to them.

Their responsibilities and available functionality include:

- Viewing their assignments.
- Accessing assigned complaint details.
- Viewing complaint locations and available supporting information.
- Updating complaint progress.
- Marking work as started or completed through the permitted status workflow.
- Adding progress information where supported.
- Receiving assignment notifications.
- Viewing their field staff dashboard.

The backend enforces role-based permissions to ensure that users can only perform operations allowed for their roles.

## 1.5 Implemented and Planned AI Capabilities

Artificial intelligence is incorporated into MtaaSmart AI to support complaint analysis and improve the organisation of submitted reports.

The project distinguishes between AI capabilities that have been implemented and additional capabilities proposed for future development.

### A. Implemented AI Capabilities

**1. Text-Based Complaint Classification**

The system analyses complaint descriptions and suggests an appropriate category.

Examples of supported categories include:

- WATER
- DRAINAGE
- ROADS
- WASTE
- HEALTH
- LIGHTING
- ENVIRONMENT
- OTHER

This helps administrators identify the general type of problem being reported.

**2. Image Recognition**

The system uses the CLIP image recognition model to analyse uploaded complaint images and identify the category that best matches the image.

The model compares an image against text descriptions representing the supported complaint categories.

The returned scores are relative similarity scores rather than calibrated probabilities.

**3. Duplicate Complaint Detection**

The system uses text similarity and geographical information to identify potentially similar complaints.

The implemented duplicate detection approach considers:

- Text similarity between complaint descriptions.
- A geographical distance threshold of 0.5 kilometres.
- A comparison window of 180 days.
- A text similarity threshold of 0.55.

This helps identify complaints that may describe an already reported community problem.

**4. Department Recommendations**

The system uses complaint categories to suggest the department responsible for handling a reported issue.

This supports the administrator's review and assignment process.

AI-generated suggestions do not replace administrator decisions or human review.

### B. Planned AI Enhancements

The following capabilities are potential future extensions and are not presented as completed features:

**1. AI Chatbot**

A conversational assistant that could guide citizens through complaint submission, answer frequently asked questions and provide information about complaint tracking.

**2. Predictive Hotspot Analysis**

An analytical feature that could identify areas experiencing repeated community problems and help authorities prioritise interventions.

**3. AI-Generated Complaint Summaries**

A feature that could generate concise summaries of complaint records to support administrative review.

The project already includes standard reporting functionality through dashboard visualisations and CSV export. These existing reports should be distinguished from future AI-generated summaries and reports.

## 1.6 Technology Stack

MtaaSmart AI uses a full-stack development architecture consisting of a frontend, backend, database and AI-related libraries.

The main technologies include:

| Technology | Purpose |
|---|---|
| Python 3.12.2 | Main backend programming language. |
| Django 5.2.19 | Backend web framework. |
| Django REST Framework | Building REST API endpoints. |
| SimpleJWT | Token-based API authentication. |
| PostgreSQL 18 | Relational database management. |
| Docker | Running the PostgreSQL development database. |
| React | Building the frontend user interface. |
| Vite | Frontend development and build tooling. |
| JavaScript | Frontend application logic. |
| HTML5 | Frontend structure. |
| CSS3 | Frontend styling. |
| Bootstrap | Responsive layout and interface components. |
| Axios | HTTP communication between frontend and backend. |
| Recharts | Dashboard and report visualisations. |
| html2canvas | Capturing rendered frontend content for image-based output. |
| Pillow | Image handling and processing. |
| scikit-learn | Machine-learning and text similarity functionality. |
| PyTorch | Deep-learning model execution. |
| Transformers | Accessing the CLIP image recognition model. |
| psycopg | PostgreSQL database connectivity. |
| Git and GitHub | Source code version control and project hosting. |

The frontend and backend operate as separate components and communicate through HTTP API requests.

## 1.7 Overall System Architecture

MtaaSmart AI follows a client-server architecture.

The system consists of four main layers.

### A. Frontend Layer

The frontend is developed using React and provides the user interfaces for:

- Citizens.
- Administrators.
- Field staff.

It communicates with the backend through Axios HTTP requests.

### B. Backend Layer

The backend is developed using Django and Django REST Framework.

It handles:

- User authentication.
- Role-based permissions.
- Complaint management.
- Department management.
- Assignment management.
- Notification management.
- API request processing.
- Application business logic.

Reusable service functions handle important operations such as complaint submission, complaint status changes, assignment creation and notification generation.

### C. Database Layer

PostgreSQL stores the application's persistent records.

These include:

- User accounts.
- Departments.
- Complaints.
- Assignments.
- Complaint status history.
- Notifications.

Django's ORM manages communication between the backend and the database.

### D. AI Layer

The AI functionality is integrated into the backend.

It supports:

- Text-based complaint classification.
- Image-based complaint recognition using CLIP.
- Duplicate complaint detection.
- Department recommendations.

The AI layer provides supporting analysis to the complaint management workflow. Administrators remain responsible for reviewing complaints and making operational decisions.

Additional AI capabilities, such as conversational assistance and predictive hotspot analysis, remain future development opportunities.

## 1.8 Development Approach

The project was developed incrementally, with the application structure and core functionality implemented before expanding into additional features.

The development process involved the following major stages:

1. Setting up the Python development environment.
2. Creating the Django backend project.
3. Configuring the PostgreSQL database using Docker.
4. Implementing the custom user model and application roles.
5. Developing department and complaint management functionality.
6. Implementing assignment management and complaint status workflows.
7. Developing the notification system.
8. Building the React frontend and integrating it with the backend API.
9. Implementing AI-assisted complaint analysis.
10. Developing dashboards and reporting functionality.
11. Testing backend operations, API access and frontend functionality.
12. Improving the user interface and documenting the implementation.

Development involved continuous debugging, verification and refinement to ensure that the different application components worked together.

## 1.9 Project Scope

The current project focuses on community complaint reporting and management.

The implemented scope includes:

- User registration and authentication.
- Role-based access control.
- Complaint submission and tracking.
- Supporting image uploads.
- Complaint categorisation.
- AI-assisted text and image analysis.
- Duplicate complaint detection.
- Department recommendations.
- Complaint review and assignment.
- Field staff progress updates.
- Complaint status history.
- Role-specific notifications.
- Citizen, administrator and field staff dashboards.
- Dashboard reporting and CSV export.

The following remain outside the completed implementation and may be considered for future development:

- AI conversational chatbot.
- Predictive community problem hotspot analysis.
- AI-generated complaint summaries and reports.
- Production deployment and operational infrastructure.
- Additional advanced analytics and integrations.

## 1.10 Development Status

MtaaSmart AI has progressed from its initial project setup into a functional full-stack application.

The backend, database, frontend, notification system, assignment workflows and AI-assisted complaint analysis have been implemented and integrated.

The project has also undergone backend testing, API verification and frontend development checks.

Development documentation is maintained to record the architecture, implementation decisions, challenges, testing activities and opportunities for future improvement.

The project remains open to further refinement, particularly in user-interface improvements, testing, documentation and production-readiness planning.


# 2. Development Environment and Initial Project Setup

## 2.1 Introduction

The first stage of developing MtaaSmart AI involved preparing the development environment and establishing the foundation for the application.

The environment was configured to support backend development, database management, frontend development, AI integration and application testing.

The project was developed on a Windows computer, with Python and Django used for backend development, PostgreSQL for data storage and Docker for running the development database.

The setup process also involved creating a structured project directory, establishing a Python virtual environment and installing the required dependencies.

## 2.2 Development Machine and Operating Environment

Development was carried out using a Windows-based computer.

The main development environment included:

| Component | Configuration |
|---|---|
| Operating system | Windows |
| Processor | Intel Core i5-1135G7 |
| RAM | 16 GB |
| Storage | 477 GB SSD |
| Python | 3.12.2 |
| Virtual environment | Python `venv` |
| Backend framework | Django 5.2.19 |
| Database | PostgreSQL 18 |
| Database runtime | Docker |
| Frontend runtime | Node.js and npm |
| Code editor | Visual Studio Code |
| Version control | Git |
| Remote repository | GitHub |

Windows Subsystem for Linux (WSL 2) with Ubuntu was also available in the development environment for Linux-based development activities.

## 2.3 Development Tools

The following tools supported the development process.

### A. Visual Studio Code

Visual Studio Code was used as the primary code editor.

It provided an environment for editing Python, JavaScript, JSX, CSS, HTML and configuration files.

It was also used for:

- Navigating the project structure.
- Running terminal commands.
- Debugging application code.
- Managing frontend and backend files.
- Reviewing Git changes.

### B. Python

Python was used as the main backend programming language.

Python 3.12.2 was installed and used to run Django, execute backend services, manage database operations and support AI-related functionality.

### C. Django and Django REST Framework

Django was selected as the backend web framework because it provides structured application development, database integration, authentication support and an ORM.

Django REST Framework was used to expose backend functionality through REST API endpoints, allowing the React frontend to communicate with the application.

### D. PostgreSQL and Docker

PostgreSQL was selected as the relational database management system.

Docker was used to run PostgreSQL in a container, separating the database runtime from the main Windows development environment.

### E. Node.js and npm

Node.js and npm supported the React frontend development environment.

Vite was used to manage the frontend development server and production build process.

On Windows PowerShell, `npm.cmd` was used where necessary because the PowerShell execution policy could prevent the `npm` PowerShell script from running.

### F. Git and GitHub

Git was used for source code version control, while GitHub provided remote repository hosting.

These tools supported tracking code changes, maintaining project history and storing the project remotely.

## 2.4 Project Directory Structure

The project was organised into separate backend, frontend and documentation directories.

The main structure was:

```text
MtaaSmart-AI/
│
├── backend/
│   ├── accounts/
│   ├── complaints/
│   ├── notifications/
│   ├── assignments/
│   ├── departments/
│   ├── config/
│   ├── manage.py
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── App.css
│   ├── public/
│   ├── package.json
│   └── ...
│
├── docs/
│   └── MtaaSmart_AI_Comprehensive_Technical_Documentation.md
│
└── .gitignore
```

The backend and frontend were maintained as separate application components.

The backend contained Django applications responsible for user management, complaints, notifications, assignments and departments.

The frontend contained the React application, reusable components, dashboards and user interfaces.

The `docs` directory was used to maintain the project's technical documentation.

## 2.5 Creating the Python Virtual Environment

A Python virtual environment was created inside the backend directory.

The virtual environment isolated project dependencies from other Python applications installed on the computer.

The setup commands were executed in Windows PowerShell.

First, the backend directory was opened:

```powershell
cd C:\Users\user\OneDrive\Desktop\MtaaSmart-AI\backend
```

The virtual environment was created using:

```powershell
python -m venv .venv
```

It was activated using:

```powershell
.venv\Scripts\Activate.ps1
```

After activation, the terminal displayed the virtual environment name:

```text
(.venv)
```

This confirmed that commands executed through the environment would use its installed Python packages.

## 2.6 Installing Backend Dependencies

The backend dependencies were installed inside the activated virtual environment.

The main dependencies included Django, Django REST Framework, SimpleJWT, PostgreSQL connectivity, image processing and AI libraries.

The dependency installation command was:

```powershell
python -m pip install -r requirements.txt
```

The project used the following principal backend dependencies:

| Package | Version | Purpose |
|---|---|---|
| Django | 5.2.19 | Backend web framework. |
| djangorestframework | 3.18.3 | REST API development. |
| djangorestframework-simplejwt | 5.5.1 | JWT authentication. |
| psycopg | 3.3.9 | PostgreSQL database connectivity. |
| python-dotenv | 1.2.4 | Loading environment configuration. |
| Pillow | 13.0.0 | Image processing. |
| scikit-learn | 1.10.0 | Machine-learning and text similarity functionality. |
| PyTorch | Project dependency version | Deep-learning model execution. |
| Transformers | Project dependency version | Accessing pretrained AI models. |

The exact installed package versions were managed through the backend dependency configuration.

## 2.7 Creating the Django Backend Project

Django was used to establish the backend application.

The backend project included the main Django configuration, URL routing, application registration, database configuration and API infrastructure.

The Django project was configured to support the different application modules.

The backend included dedicated Django applications for functionality such as:

- User accounts and authentication.
- Complaint management.
- Notifications.
- Assignment management.
- Department management.

The Django management commands were executed from the backend directory because that directory contained `manage.py`.

For example, the Django development server was started using:

```powershell
python manage.py runserver
```

The backend development server was accessible locally at:

```text
http://127.0.0.1:8000/
```

## 2.8 Configuring the PostgreSQL Database with Docker

PostgreSQL was used to store the application's persistent data.

Instead of installing and managing the database server directly within the Windows environment, Docker was used to run PostgreSQL in a container.

The development database configuration used:

| Setting | Value |
|---|---|
| Container name | `mtaasmart-db-v2` |
| Docker image | `postgres:18` |
| Database name | `mtaasmart_db` |
| Container port | `5432` |
| Host port | `5433` |

The port mapping allowed the Django application running on Windows to communicate with PostgreSQL inside the Docker container.

The connection was made through the host port `5433`, which mapped to PostgreSQL's container port `5432`.

The database credentials and connection settings were maintained through environment configuration rather than being included directly in application code.

This Docker configuration was intended for local development and should not be treated as a complete production deployment configuration.

## 2.9 Configuring Django Database Connectivity

Django was configured to communicate with PostgreSQL through its database settings.

The database configuration used the PostgreSQL backend and the connection details supplied through environment variables.

The general configuration structure was:

```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.getenv("DB_NAME"),
        "USER": os.getenv("DB_USER"),
        "PASSWORD": os.getenv("DB_PASSWORD"),
        "HOST": os.getenv("DB_HOST", "localhost"),
        "PORT": os.getenv("DB_PORT", "5433"),
    }
}
```

The environment variables supplied the database name, username, password, host and port.

This approach kept sensitive database credentials outside the main source code.

The actual environment variable names and settings in the project configuration were maintained in the backend environment files.

## 2.10 Applying Database Migrations

After configuring Django and PostgreSQL, database migrations were used to create and update the database schema.

The following command was used to generate migration files when model changes required them:

```powershell
python manage.py makemigrations
```

The migrations were applied using:

```powershell
python manage.py migrate
```

Django migrations provided a structured way to manage database schema changes as the application developed.

This became particularly important as additional models and relationships were introduced for complaints, departments, assignments, notifications and other application functionality.

## 2.11 Verifying the Initial Backend Configuration

The initial backend configuration was checked using Django's system check command:

```powershell
python manage.py check
```

This command checked the Django project configuration for common issues.

The development server was also started to verify that the application could run locally:

```powershell
python manage.py runserver
```

The backend was accessible through the local development address:

```text
http://127.0.0.1:8000/
```

These checks helped confirm that the initial Django environment was configured sufficiently to proceed with application development.

A successful Django system check does not, by itself, prove that every database operation or API endpoint works correctly. Those areas were verified through further testing during development.

## 2.12 Environment Configuration and Security

Environment-specific settings were separated from the main application source code.

Sensitive configuration values, including database credentials and secret values, were kept in environment files.

The project also used Git ignore rules to prevent environment files and other generated or sensitive files from being committed to the repository.

Examples of files and directories excluded from version control included:

- `.env` files.
- Python virtual environments.
- Local database files.
- Uploaded media.
- Frontend `node_modules`.
- Generated frontend build files.

This helped reduce the risk of accidentally publishing sensitive configuration and unnecessary generated files.

## 2.13 Development Setup Challenges

Several practical considerations arose while preparing and maintaining the development environment.

### A. Python Virtual Environment Management

The project required a separate virtual environment to keep its Python dependencies organised.

**Approach:** A `.venv` directory was created inside the backend directory and activated before running Django commands.

### B. PostgreSQL Port Mapping

PostgreSQL ran inside Docker on its default container port, while the Windows host used a different port to access it.

**Approach:** The host port `5433` was mapped to the container port `5432`, and Django was configured to connect through the host port.

### C. PowerShell npm Execution

PowerShell could block execution of the npm PowerShell script because of its execution policy.

**Approach:** The Windows command wrapper `npm.cmd` was used to execute frontend npm commands.

### D. Separating Backend and Frontend Dependencies

The backend and frontend required different dependency managers and project configurations.

**Approach:** Django dependencies were maintained in the backend, while frontend dependencies were managed through the frontend's `package.json`.

This separation made it easier to manage and troubleshoot each application component independently.

## 2.14 Outcome of the Initial Setup

The initial development environment established the foundation for building MtaaSmart AI.

The completed setup provided:

- A configured Python development environment.
- An isolated backend virtual environment.
- A Django backend project.
- Django REST Framework for API development.
- A PostgreSQL database running through Docker.
- Database connectivity between Django and PostgreSQL.
- A separate React frontend development environment.
- Git-based source code management.
- A structured project directory.
- Environment configuration and Git ignore rules.

With the development environment established, implementation could proceed to the core application architecture, user management, database models and complaint management functionality.


# 3. System Requirements and Functional Design

## 3.1 Introduction

This section describes the functional and non-functional requirements of MtaaSmart AI and explains how the system is designed to support community problem reporting and resolution.

The requirements define what the system should do, how users interact with it and the quality standards expected from its operation.

The system was designed around three primary user roles: citizens, administrators and field staff.

Each role has specific responsibilities and permissions to ensure that complaints move through an organised management process.

## 3.2 Functional Requirements

Functional requirements describe the operations and services that the system provides to its users.

The main functional requirements are grouped according to the system's core features.

### A. User Registration and Authentication

The system provides user account management and authentication.

The requirements include:

1. Allow users to register accounts where registration is enabled.
2. Allow registered users to log in.
3. Authenticate users through token-based authentication.
4. Identify users according to their assigned application roles.
5. Restrict access to protected functionality based on authentication and permissions.
6. Allow users to log out by ending their frontend session and removing the locally stored access token.

### B. Complaint Submission

Citizens must be able to report community problems through the application.

The requirements include:

1. Allow authenticated citizens to submit complaints.
2. Capture a complaint title and description.
3. Allow citizens to select or provide the relevant complaint category where applicable.
4. Capture the reported location.
5. Support image uploads as evidence.
6. Validate submitted information before saving a complaint.
7. Store complaint details in the database.
8. Make submitted complaints available for administrative review.

### C. Complaint Tracking

Citizens must be able to monitor complaints they have submitted.

The requirements include:

1. Display complaints belonging to the authenticated citizen.
2. Show complaint reference information.
3. Display complaint categories and current statuses.
4. Provide access to complaint details.
5. Display available complaint status history.
6. Show relevant notifications about complaint progress.

### D. Complaint Review and Management

Administrators must be able to manage submitted complaints.

The requirements include:

1. View complaints submitted by citizens.
2. Access complaint descriptions, locations and supporting images.
3. Review AI-generated category suggestions.
4. Review potentially duplicated complaints.
5. Change complaint statuses according to the permitted workflow.
6. Add administrative review information where supported.
7. Assign eligible complaints to appropriate departments and field staff.
8. Monitor the progress of complaints until closure.

### E. Department Management

The system must support the organisation of complaints according to responsible departments.

The requirements include:

1. Allow administrators to view departments.
2. Support department creation and management.
3. Associate complaints with relevant departments.
4. Use complaint categories to support department recommendations.
5. Allow assignment operations to consider department responsibility.

### F. Assignment Management

The system must support the allocation of complaints to field staff.

The requirements include:

1. Allow administrators to assign eligible complaints to field staff.
2. Associate assignments with the relevant complaint.
3. Associate assignments with the responsible department.
4. Record assignment information, including due dates where provided.
5. Allow field staff to view their own assignments.
6. Allow authorised field staff to update the progress of their assignments.
7. Prevent field staff from updating assignments that do not belong to them.
8. Track assignment statuses.
9. Complete an active assignment when its associated complaint is formally closed.

### G. Complaint Status Management

The system must maintain an organised complaint lifecycle.

The main statuses are:

| Status | Description |
|---|---|
| SUBMITTED | A citizen has submitted a complaint. |
| UNDER_REVIEW | An administrator is reviewing the complaint. |
| ASSIGNED | The complaint has been allocated to field staff. |
| IN_PROGRESS | Work on the complaint has started. |
| RESOLVED | Field staff have reported that the work has been completed. |
| CLOSED | The complaint has been reviewed and formally closed by an administrator. |
| REJECTED | The complaint has been rejected following administrative review. |
| REOPENED | A previously resolved or closed complaint has been reopened for further attention. |

The system uses controlled status transitions to maintain consistency and prevent unauthorised changes.

### H. Notification Management

The notification system keeps relevant users informed about complaint activities.

The requirements include:

1. Generate notifications for important complaint events.
2. Notify citizens about relevant updates to their complaints.
3. Notify field staff when complaints are assigned to them.
4. Notify administrators about relevant events, including work-started updates.
5. Display notifications through role-specific interfaces.
6. Show unread notification counts.
7. Allow users to mark their notifications as read.
8. Restrict users to notifications associated with their own accounts.

### I. AI-Assisted Complaint Analysis

The system uses AI to support complaint analysis.

The implemented requirements include:

1. Analyse complaint descriptions and suggest categories.
2. Analyse uploaded images using the CLIP image recognition model.
3. Return relevant image category suggestions and similarity scores.
4. Identify potentially duplicated complaints.
5. Recommend departments based on complaint categories.
6. Make analysis results available for administrative review.
7. Allow human review rather than treating AI suggestions as final decisions.

### J. Dashboard and Reporting

The system provides dashboards and reporting functionality for monitoring application activity.

The requirements include:

1. Provide a citizen dashboard showing complaint-related information.
2. Provide an administrator dashboard with complaint and management statistics.
3. Provide a field staff dashboard showing assignment-related information.
4. Display complaint and assignment statuses.
5. Provide report visualisations.
6. Support CSV export of report data.
7. Present relevant information according to each user's role.

## 3.3 Non-Functional Requirements

Non-functional requirements describe the quality attributes and operational expectations of the system.

### A. Security

The application should protect user accounts and application data.

Security requirements include:

- Authentication for protected endpoints.
- Role-based access control.
- Ownership checks for user-specific records.
- Secure handling of credentials and environment variables.
- Validation of incoming application data.
- Controlled access to complaint images and other protected resources.

### B. Usability

The application should provide an understandable and accessible interface.

Usability requirements include:

- Clear navigation.
- Role-specific dashboards.
- Readable complaint information.
- Understandable status indicators.
- Consistent notification presentation.
- Responsive layouts for different screen sizes.

### C. Reliability

The application should process operations consistently and handle errors appropriately.

Reliability requirements include:

- Validating submitted information.
- Maintaining database relationships.
- Using database transactions for important multi-step operations.
- Handling AI processing failures without unnecessarily preventing complaint submission.
- Maintaining complaint status history.

### D. Performance

The application should provide reasonable response times during normal development and testing conditions.

Performance considerations include:

- Efficient database queries.
- Appropriate database indexing where required.
- Reusing loaded AI models rather than unnecessarily loading them for every request.
- Avoiding unnecessary frontend API requests.
- Managing image processing and uploaded file sizes.

### E. Maintainability

The application should be organised in a way that supports future development.

Maintainability requirements include:

- Separating backend functionality into Django applications.
- Using reusable service functions.
- Keeping serializers, views and models organised.
- Maintaining separate frontend components.
- Managing dependencies through project configuration files.
- Using Git for source code version control.
- Maintaining technical documentation.

### F. Scalability

The system should provide a foundation for future expansion.

Potential areas of expansion include:

- Supporting more users and departments.
- Handling additional complaint categories.
- Introducing additional AI capabilities.
- Integrating mapping and location services.
- Supporting deployment on cloud infrastructure.

These are design considerations and future opportunities rather than claims that production-scale capacity has already been demonstrated.

## 3.4 User Roles and Access Control

MtaaSmart AI uses role-based access control to separate responsibilities.

| Functionality | Citizen | Administrator | Field Staff |
|---|---|---|---|
| Submit complaints | Yes | No | No |
| View own complaints | Yes | As authorised through administration | Through assigned complaint details |
| Review complaints | No | Yes | No |
| Manage departments | No | Yes | No |
| Assign complaints | No | Yes | No |
| View own assignments | No | No | Yes |
| Update assigned work | No | No | Yes |
| Manage complaint closure | No | Yes | No |
| View notifications | Yes | Yes | Yes |
| View dashboards | Yes | Yes | Yes |
| Access reports and CSV export | No | Yes | No |

Access is enforced by the backend rather than relying only on frontend navigation.

This ensures that hiding a page or button does not automatically grant or remove permission to perform an API operation.

## 3.5 Complaint Lifecycle Design

The complaint lifecycle provides a structured process for handling reports from submission through resolution.

The main workflow is:

```text
Citizen submits complaint
          |
          v
       SUBMITTED
          |
          v
     UNDER_REVIEW
          |
          v
       ASSIGNED
          |
          v
      IN_PROGRESS
          |
          v
       RESOLVED
          |
          v
        CLOSED
```

Additional outcomes include:

- REJECTED: Used when an administrator rejects a complaint.
- REOPENED: Used when a previously resolved or closed complaint requires further attention.

The lifecycle separates the field staff's report of completed work from the administrator's formal closure of the complaint.

This distinction helps maintain accountability and prevents a complaint from being treated as formally closed solely because field staff have marked the work as resolved.

## 3.6 Assignment Lifecycle Design

Assignments have their own status management process.

The implemented assignment statuses are:

| Status | Description |
|---|---|
| ACTIVE | The assignment is currently active. |
| COMPLETED | The associated work has reached formal completion. |
| CANCELLED | The assignment has been cancelled. |

The assignment lifecycle is connected to complaint management.

When an eligible complaint is assigned, an active assignment is created and associated with the selected field staff member and department.

Field staff can update the complaint's progress within the permissions of their assignment.

When the complaint is formally closed, the associated active assignment is marked as completed.

## 3.7 AI-Assisted Decision Support

AI functionality is included as a supporting component of the complaint management process.

The system analyses complaint descriptions and images to generate category suggestions.

It also checks for potentially duplicated submissions and recommends departments based on complaint categories.

The AI results are intended to assist administrators during complaint review.

The system does not treat every AI result as a confirmed fact. In particular, image similarity scores are relative to the supplied category descriptions and should not be interpreted as calibrated probabilities.

Human review remains important when deciding how a complaint should be categorised, assigned and resolved.

## 3.8 System Interaction Overview

The general interaction between the application's users and its components follows this process:

1. A user logs in through the React frontend.
2. The frontend sends authentication details to the Django backend.
3. The backend authenticates the user and returns the appropriate authentication tokens.
4. The frontend uses the access token when making protected API requests.
5. The backend checks authentication, permissions and request data.
6. The relevant application service processes the requested operation.
7. Data is retrieved from or saved to PostgreSQL.
8. The backend returns an API response.
9. The frontend updates the interface using the returned information.
10. Where a relevant complaint event occurs, the notification service generates notifications for the appropriate recipients.

This interaction allows the frontend, backend, database and notification components to operate as one integrated application.

## 3.9 Requirement Validation

The requirements were translated into application features and verified through development and testing.

Examples of validation include:

| Requirement | Validation approach |
|---|---|
| User authentication | Authentication and protected API tests. |
| Complaint submission | Complaint creation tests and frontend verification. |
| Complaint tracking | Citizen complaint list and detail verification. |
| Role-based access | Permission and ownership tests. |
| Assignment management | Assignment creation and status tests. |
| Notification management | Notification creation, retrieval and read-status tests. |
| AI analysis | Text and image analysis tests using sample complaints. |
| Dashboard functionality | Manual verification of role-specific dashboards. |
| Reporting | Verification of report visualisations and CSV export. |

Detailed test cases, test results and verification evidence are documented in the testing section.

## 3.10 Summary

This section defined the functional and non-functional requirements of MtaaSmart AI.

It described the responsibilities of citizens, administrators and field staff, as well as the system's complaint management, assignment, notification, reporting and AI-assisted analysis capabilities.

The requirements provided a foundation for implementing the application architecture and ensuring that the different components supported a consistent complaint management workflow.

# 4. System Architecture and Application Design

## 4.1 Introduction

MtaaSmart AI follows a client-server architecture in which the frontend, backend, database and AI components work together to provide community complaint management functionality.

The architecture separates the user interface from application processing and data storage. This makes the system easier to maintain, test and extend.

The frontend is developed using React, while the backend uses Django and Django REST Framework. PostgreSQL provides persistent data storage, and the AI functionality is integrated into the backend to support complaint analysis.

The different components communicate through REST API requests.

## 4.2 High-Level System Architecture

The system consists of four main layers:

1. Presentation layer – React frontend.
2. Application layer – Django and Django REST Framework backend.
3. Data layer – PostgreSQL database.
4. AI layer – Machine-learning and image-recognition functionality.

### Architecture Overview

```text
+--------------------------------------------------+
|                   USERS                          |
|                                                  |
|       Citizen       Administrator     Field Staff|
+-------------------------+------------------------+
                          |
                          v
+--------------------------------------------------+
|              PRESENTATION LAYER                  |
|                                                  |
|                  React Frontend                  |
|                                                  |
|  Citizen Portal | Admin Dashboard | Field Portal |
|  Notifications  | Reports         | Complaints   |
+-------------------------+------------------------+
                          |
                    HTTP / REST API
                          |
                          v
+--------------------------------------------------+
|               APPLICATION LAYER                  |
|                                                  |
|             Django REST Framework                |
|                                                  |
| Authentication | Permissions | Serializers      |
| Views           | Services    | URL Routing      |
+-------------------------+------------------------+
                          |
             +------------+------------+
             |                         |
             v                         v
+-------------------------+  +---------------------+
|       DATA LAYER        |  |       AI LAYER      |
|                         |  |                     |
|     PostgreSQL          |  | Text Classification |
|                         |  | CLIP Image Analysis |
| Users                   |  | Duplicate Detection |
| Complaints              |  | Department Suggestion|
| Departments             |  |                     |
| Assignments             |  +---------------------+
| Notifications           |
| Status History          |
+-------------------------+
```

The diagram represents the logical application architecture. It does not imply that the AI functionality runs as a separate deployed service; the implemented AI processing is integrated into the Django backend.

## 4.3 Frontend Architecture

The frontend provides the interface through which users interact with MtaaSmart AI.

It was developed using:

- React.
- JavaScript.
- Vite.
- HTML5.
- CSS3.
- Bootstrap.
- Axios.

React was used to build reusable interface components and role-specific application views.

The frontend is responsible for:

- Displaying application pages.
- Collecting complaint information.
- Showing complaint and assignment details.
- Displaying dashboard statistics.
- Presenting notifications.
- Displaying AI analysis results.
- Communicating with the backend API.
- Updating the interface using API responses.

### Main Frontend Interfaces

**A. Citizen Portal**

The citizen portal provides:

- Dashboard statistics.
- Complaint submission.
- My Complaints.
- Complaint details and progress.
- Notifications.

**B. Administrator Dashboard**

The administrator interface provides:

- Dashboard statistics.
- Complaint management.
- Assignment management.
- Department management.
- Field staff management.
- User management.
- Notifications.
- Reports and CSV export.

**C. Field Staff Portal**

The field staff interface provides:

- Assignment statistics.
- Active work information.
- My Assignments.
- Assigned complaint details.
- Progress updates.
- Notifications.

The frontend uses role-specific navigation and page rendering to present the functionality relevant to each user role.

## 4.4 Backend Architecture

The backend handles application logic, authentication, authorisation, data validation and database operations.

It was developed using Django and Django REST Framework.

The backend follows a layered structure involving:

1. Models – Define database entities and relationships.
2. Serializers – Validate incoming data and convert model data into API responses.
3. Views – Handle incoming HTTP requests and return responses.
4. Services – Contain reusable business logic.
5. URLs – Connect API routes to their corresponding views.
6. Permissions – Control access to protected operations.

This separation helps keep application responsibilities organised.

### A. Models

Django models represent the application's main data entities.

Examples include:

- User.
- Complaint.
- Department.
- Assignment.
- Notification.
- Complaint status history.

The models define fields, relationships and database-level behaviour.

### B. Serializers

Serializers are responsible for validating incoming API data and converting model instances into representations that can be returned through the API.

They also help control which fields can be submitted or modified by users.

### C. Views

Views receive API requests, apply authentication and permission checks, invoke the relevant application logic and return responses.

### D. Service Layer

Reusable service functions handle important business operations.

Examples include:

- `submit_complaint()`
- `change_complaint_status()`
- `create_assignment()`
- `create_notification()`

The service layer reduces duplicated business logic and helps keep views focused on request handling.

## 4.5 Django Application Structure

The backend is organised into separate Django applications according to their responsibilities.

The main application areas include:

| Application | Responsibility |
|---|---|
| `accounts` | User accounts, authentication and role management. |
| `complaints` | Complaint submission, review, classification and status management. |
| `departments` | Department records and management. |
| `assignments` | Assignment creation, ownership and progress management. |
| `notifications` | Notification creation, retrieval and read-status management. |
| `config` | Main Django project configuration and URL routing. |

Each application contains the code needed to support its specific functionality.

This modular structure makes it easier to maintain and expand the system without placing all functionality in a single application.

## 4.6 Database Architecture

PostgreSQL is used as the primary relational database.

The database stores application records and maintains relationships between users, complaints, departments, assignments, notifications and complaint status history.

Django's Object-Relational Mapper (ORM) handles database operations.

The main relationships include:

- A user can submit multiple complaints.
- A department can be associated with multiple complaints.
- A complaint can have associated assignments.
- Field staff can have multiple assignments.
- A complaint can have multiple status history records.
- A user can receive multiple notifications.
- Notifications can be associated with complaints.

The database architecture supports structured storage, data integrity and retrieval of application information.

Detailed database models and relationships are discussed in Section 10.

## 4.7 AI Architecture

The AI functionality is integrated into the backend and supports complaint analysis.

The implemented components include:

### A. Text Classification

The system analyses complaint descriptions and suggests a complaint category.

This supports the initial classification of reports.

### B. Image Recognition

The system uses the pretrained CLIP model, `openai/clip-vit-base-patch32`, to compare uploaded complaint images with descriptions of supported complaint categories.

The model returns similarity scores and category rankings.

These scores represent relative similarity to the supplied category descriptions, not calibrated probabilities.

### C. Duplicate Detection

The duplicate detection functionality compares complaint descriptions using text similarity and considers geographical distance and the age of existing complaints.

This helps identify potentially repeated reports.

### D. Department Recommendations

The system uses complaint category information to suggest a suitable department.

The recommendations support administrative review and assignment decisions.

AI analysis is intended to assist the complaint management process rather than replace human decision-making.

## 4.8 Frontend and Backend Communication

The React frontend communicates with the Django backend through REST API endpoints.

Axios is used to send HTTP requests and receive API responses.

The local development API base URL is:

```text
http://127.0.0.1:8000
```

The frontend uses an Axios request interceptor to attach the access token to protected requests.

The general request flow is:

```text
User interacts with React interface
              |
              v
       Axios HTTP request
              |
              v
       Django REST API
              |
              v
 Authentication and permissions
              |
              v
       Request validation
              |
              v
       Service processing
              |
              v
       PostgreSQL database
              |
              v
       API response
              |
              v
       React interface update
```

This architecture allows the frontend and backend to operate independently while exchanging application data through defined API endpoints.

## 4.9 Authentication and Authorisation Architecture

The backend uses JSON Web Token (JWT) authentication through SimpleJWT.

After successful authentication, the frontend receives authentication tokens and uses the access token when accessing protected API endpoints.

The backend verifies the token and applies the relevant permission checks before allowing protected operations.

The system also applies role-based access control.

For example:

- Citizens can submit and track their own complaints.
- Administrators can review complaints and manage assignments.
- Field staff can access and update work assigned to them.

Ownership checks are also used to prevent users from accessing records belonging to other users where access is restricted.

Detailed authentication and security implementation is discussed in Section 11.

## 4.10 Complaint Processing Architecture

Complaint processing involves several components working together.

The general process is:

1. A citizen submits a complaint through the React frontend.
2. The frontend sends the complaint information to the Django API.
3. The backend validates the submitted information.
4. The complaint processing service handles the submission.
5. The complaint is stored in PostgreSQL.
6. Available AI services analyse the complaint description and uploaded image.
7. The system records the available analysis results.
8. A notification is generated for the appropriate recipient.
9. The citizen can view the submitted complaint through the portal.
10. An administrator can review and process the complaint.

AI processing is designed to support complaint submission rather than make successful submission entirely dependent on the availability of an AI model.

## 4.11 Assignment Processing Architecture

Assignment management connects complaint review with field operations.

The process follows this sequence:

1. An administrator reviews a submitted complaint.
2. The complaint is moved into the appropriate review stage.
3. The administrator selects a suitable department and field staff member.
4. The backend validates the assignment request.
5. An assignment record is created.
6. The complaint is updated to reflect its assigned status.
7. Relevant notifications are generated.
8. Field staff access the assignment through their portal.
9. Field staff update the progress of the assigned work.
10. The administrator reviews the resolution and formally closes the complaint when appropriate.

The backend controls assignment ownership and permitted status changes.

This helps ensure that field staff can only update assignments they are authorised to manage.

## 4.12 Notification Architecture

The notification system is integrated with complaint and assignment operations.

When important events occur, the backend notification service creates notification records for the relevant users.

Examples include:

- Complaint submission.
- Complaint review.
- Complaint assignment.
- Work starting.
- Complaint resolution.
- Complaint closure.
- Complaint rejection.
- Complaint reopening.

Notifications are retrieved through authenticated API endpoints and displayed in the relevant user portal.

Users can view their notifications and mark them as read.

The backend restricts notification access to the intended recipient.

Detailed notification implementation is discussed in Section 8.

## 4.13 Architectural Benefits

The selected architecture provides several benefits.

**Separation of responsibilities:** The frontend, backend, database and AI components have distinct responsibilities.

**Maintainability:** Django applications and reusable React components make it easier to organise and update the system.

**Security:** Authentication, role-based permissions and ownership checks are handled by the backend.

**Reusability:** Service functions allow important business operations to be reused across different request handlers.

**Extensibility:** The architecture provides a foundation for adding new complaint categories, integrations and AI capabilities.

**Data consistency:** PostgreSQL and Django transactions support reliable management of related records.

**Integration:** REST APIs allow the React frontend to communicate with backend services through a consistent interface.

## 4.14 Summary

MtaaSmart AI uses a modular client-server architecture built around React, Django REST Framework and PostgreSQL.

The frontend provides role-specific user interfaces, while the backend manages application logic, authentication, permissions and data processing.

The database stores the system's persistent records, and the integrated AI components provide supporting complaint analysis.

Together, these components form the technical foundation for the complaint reporting, monitoring, assignment and resolution workflows implemented in MtaaSmart AI.


# 5. Database Design and Data Models

## 5.1 Introduction

The database is a central component of MtaaSmart AI because it stores the information required to manage users, complaints, departments, assignments, notifications and complaint progress.

The system uses PostgreSQL as its relational database management system, with Django's Object-Relational Mapper (ORM) handling database interactions.

The database was designed to maintain relationships between application entities while supporting data consistency, retrieval and updates.

This section describes the main database entities, their relationships and how they support the application's functionality.

## 5.2 Database Management System

PostgreSQL was selected as the database management system because it provides:

- Relational data storage.
- Support for primary and foreign keys.
- Transaction management.
- Data integrity constraints.
- Concurrent database access.
- Compatibility with Django's ORM.
- Support for structured queries and reporting.

During development, PostgreSQL was run through Docker.

The Django backend connected to the database using the PostgreSQL database engine and environment-based connection settings.

## 5.3 Main Database Entities

The main database entities correspond to the application's core functionality.

| Entity | Purpose |
|---|---|
| User | Stores registered user accounts and application roles. |
| Department | Stores departments responsible for handling complaints. |
| Complaint | Stores reports submitted by citizens. |
| Assignment | Stores work allocated to field staff. |
| Notification | Stores messages generated for relevant users. |
| Complaint Status History | Records changes to complaint status over time. |

These entities are connected through relationships defined in Django models.

## 5.4 User Model

The User model stores information about registered application users.

MtaaSmart AI uses a custom Django user model rather than relying entirely on Django's default user model.

The custom user model supports the application's role-based access requirements.

The main user roles are:

- CITIZEN
- ADMIN
- FIELD_STAFF

The model supports user identification, authentication and role assignment.

The role field allows the backend to distinguish between citizens, administrators and field staff when applying permissions.

The custom user model is also referenced by other database entities, including complaints, assignments and notifications.

## 5.5 Department Model

The Department model stores information about departments responsible for handling community complaints.

Examples of department responsibilities include:

- Water and sanitation issues.
- Roads and infrastructure.
- Waste management.
- Environmental matters.
- Public health concerns.

The model provides a structured way to associate complaints and assignments with the appropriate department.

Department information also supports the AI-assisted department recommendation process.

## 5.6 Complaint Model

The Complaint model is one of the most important entities in MtaaSmart AI.

It stores information submitted by citizens and supports the complaint review and resolution workflow.

The complaint record includes information such as:

- Complaint title.
- Complaint description.
- Complaint category.
- Reported location.
- Latitude and longitude, where available.
- Uploaded supporting image, where provided.
- Current complaint status.
- Submitting citizen.
- Assigned department, where applicable.
- AI analysis information, where available.
- Submission and update timestamps.

The complaint category helps organise reports according to the type of community problem.

The supported categories include:

| Category | Description |
|---|---|
| WATER | Water supply and leakage problems. |
| DRAINAGE | Blocked drains and drainage-related problems. |
| ROADS | Potholes and damaged roads. |
| WASTE | Waste disposal and waste management problems. |
| HEALTH | Public health-related concerns. |
| LIGHTING | Streetlight and public lighting problems. |
| ENVIRONMENT | Environmental issues. |
| OTHER | Problems that do not fit the other categories. |

The complaint model also supports the AI-assisted analysis functionality by storing available category suggestions and related analysis information.

## 5.7 Assignment Model

The Assignment model manages work allocated to field staff.

An assignment connects a complaint with the responsible field staff member and department.

The assignment information includes details such as:

- Associated complaint.
- Assigned field staff member.
- Responsible department.
- Assignment status.
- Assignment instructions, where provided.
- Due date, where provided.
- Creation and update timestamps.

The assignment status indicates whether the work is active, completed or cancelled.

The model supports accountability by maintaining a structured record of which field staff member is responsible for a particular assignment.

## 5.8 Notification Model

The Notification model stores messages generated when important application events occur.

The main fields include:

| Field | Purpose |
|---|---|
| recipient | User who should receive the notification. |
| complaint | Related complaint, where applicable. |
| title | Notification heading. |
| message | Notification description. |
| notification_type | Category of notification event. |
| is_read | Indicates whether the recipient has read the notification. |
| created_at | Records when the notification was created. |

The notification system supports events such as:

- COMPLAINT_SUBMITTED
- COMPLAINT_REVIEWED
- COMPLAINT_ASSIGNED
- WORK_STARTED
- COMPLAINT_RESOLVED
- COMPLAINT_CLOSED
- COMPLAINT_REJECTED
- COMPLAINT_REOPENED

Each notification belongs to a recipient account.

This relationship allows the backend to retrieve notifications belonging to the authenticated user.

## 5.9 Complaint Status History Model

Complaint status history maintains a record of changes made to a complaint during its lifecycle.

It supports accountability and allows users with the appropriate permissions to review the progress of a complaint.

Status history records may include:

- Associated complaint.
- Previous status, where recorded.
- New status.
- User responsible for the change, where recorded.
- Notes or additional information, where provided.
- Date and time of the change.

This makes it possible to follow the sequence of complaint events instead of relying only on the current status stored in the complaint record.

## 5.10 Database Relationships

The main database entities are connected through foreign-key relationships.

The relationships include:

| Relationship | Description |
|---|---|
| User → Complaint | A user can submit multiple complaints. |
| Department → Complaint | A department can be associated with multiple complaints. |
| Complaint → Assignment | A complaint can have associated assignment records. |
| User → Assignment | A field staff member can have multiple assignments. |
| Department → Assignment | A department can be associated with multiple assignments. |
| Complaint → Status History | A complaint can have multiple status history records. |
| User → Notification | A user can receive multiple notifications. |
| Complaint → Notification | A complaint can be associated with multiple notifications. |

### Relationship Overview

```text
+------------------+
|       User       |
+------------------+
       |       |
       |       +--------------------+
       |                            |
       v                            v
+------------------+       +------------------+
|     Complaint    |       |    Assignment    |
+------------------+       +------------------+
       |                            |
       |                            |
       v                            v
+------------------+       +------------------+
|  Status History  |       |    Department    |
+------------------+       +------------------+

       Complaint
           |
           v
    +----------------+
    |  Notification  |
    +----------------+
           ^
           |
          User
```

The diagram provides a simplified conceptual overview. The actual Django models define the specific foreign-key relationships and deletion behaviour.

## 5.11 Django ORM and Database Operations

Django's ORM is used to interact with PostgreSQL through Python code.

This reduces the need to write raw SQL queries for ordinary application operations.

For example, retrieving complaints belonging to a particular citizen can be handled through the ORM:

```python
complaints = Complaint.objects.filter(
    citizen=request.user
)
```

The notification system can retrieve unread notifications for the authenticated user:

```python
unread_count = Notification.objects.filter(
    recipient=request.user,
    is_read=False
).count()
```

These examples demonstrate how Django models and querysets provide access to database records.

## 5.12 Database Integrity and Transactions

Database integrity is important because MtaaSmart AI performs operations that affect multiple related records.

For example, creating an assignment involves:

1. Validating the complaint.
2. Checking the selected field staff member.
3. Checking the department.
4. Creating the assignment.
5. Updating the complaint's department and status.
6. Generating relevant notifications.

The application uses Django's transaction management to group important database operations.

The `transaction.atomic()` mechanism ensures that operations within the transaction are committed together or rolled back when an error occurs.

The assignment creation process also uses `select_for_update()` to lock the relevant complaint record during the transaction.

This helps prevent conflicting assignment operations from modifying the same complaint simultaneously.

## 5.13 Database Migrations

Django migrations were used to create and update the database schema as the application developed.

Migration files record changes to models and allow those changes to be applied consistently to the database.

The main migration commands include:

```powershell
python manage.py makemigrations
```

This generates migration files based on model changes.

```powershell
python manage.py migrate
```

This applies pending migrations to the configured database.

For example, the notification application included a migration named:

```text
0002_alter_notification_notification_type
```

This migration updated the notification type field as the notification system evolved.

Migrations helped maintain the database structure as additional functionality was introduced.

## 5.14 Database Security and Data Protection

Database access is managed through Django's configured database connection.

The application uses several measures to support data protection:

- Database credentials are maintained through environment configuration.
- User passwords are handled through Django's authentication mechanisms.
- Foreign-key relationships help maintain data integrity.
- Backend permissions restrict access to protected records.
- Notification queries filter records by the authenticated recipient.
- Complaint and assignment operations apply role and ownership checks.

The local Docker database configuration is intended for development. Production use would require additional infrastructure controls, secure backups, monitoring and restricted database access.

## 5.15 Summary

The database design provides the foundation for storing and managing MtaaSmart AI's application data.

PostgreSQL stores the main entities, while Django's ORM manages relationships and database operations.

The database supports complaint submission, department management, assignment processing, notification delivery and complaint status tracking.

Transactions, migrations and access controls help maintain data consistency and support the application's operational requirements.



# 6. User Authentication and Role-Based Access Control

## 6.1 Introduction

Authentication and authorisation are important components of MtaaSmart AI because the application supports different user roles with different responsibilities.

The system uses Django authentication and JSON Web Token (JWT) authentication to identify users and control access to protected API endpoints.

Role-based access control ensures that citizens, administrators and field staff can only perform operations permitted for their roles.

The backend is responsible for enforcing these permissions. Frontend navigation and page visibility provide a role-specific user experience but do not replace backend security checks.

## 6.2 Custom User Model

MtaaSmart AI uses a custom Django User model to support the application's user management requirements.

The custom model extends Django's user functionality and introduces application-specific roles.

The three main roles are:

| Role | Description |
|---|---|
| CITIZEN | Users who submit and track community complaints. |
| ADMIN | Users responsible for managing complaints, departments, assignments and other administrative functions. |
| FIELD_STAFF | Users responsible for handling assigned community problems and updating work progress. |

The custom user model is configured through Django's `AUTH_USER_MODEL` setting.

```python
AUTH_USER_MODEL = "accounts.User"
```

This allows other application models to reference the custom user model rather than depending directly on Django's default user model.

## 6.3 Authentication Process

Authentication verifies the identity of a user before allowing access to protected application functionality.

The general authentication process is:

1. A user enters their login credentials through the React frontend.
2. The frontend sends the credentials to the Django authentication API.
3. The backend validates the credentials.
4. If authentication succeeds, the backend returns JWT tokens.
5. The frontend stores the access token for subsequent API requests.
6. The access token is attached to protected requests.
7. Django REST Framework and SimpleJWT validate the token before allowing access to protected endpoints.

If the credentials are invalid, the backend rejects the authentication request.

## 6.4 JSON Web Token Authentication

MtaaSmart AI uses SimpleJWT to implement token-based authentication.

JWT authentication allows the frontend and backend to communicate without requiring the user to submit their login credentials with every request.

The authentication system uses two main token types.

### A. Access Token

The access token is used to authenticate requests to protected API endpoints.

The frontend stores the access token in browser `sessionStorage` under the key:

```javascript
accessToken
```

The token is retrieved when making authenticated API requests.

### B. Refresh Token

The refresh token is used to obtain a new access token when the existing access token expires, subject to the configured token policy.

The refresh-token mechanism is part of the authentication architecture. Automatic token refreshing should only be documented as implemented if the frontend actually performs that operation.

## 6.5 Axios Authentication Integration

Axios is used by the React frontend to communicate with the Django backend.

The application uses an Axios request interceptor to attach the access token to outgoing API requests.

The general implementation is:

```javascript
axiosInstance.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    }
);
```

The backend receives the token through the HTTP Authorization header.

The standard format is:

```text
Authorization: Bearer <access_token>
```

This allows protected API requests to be authenticated without repeatedly sending the user's password.

## 6.6 Role-Based Access Control

Role-based access control determines which application operations a user is permitted to perform.

The system uses the user's assigned role when applying permissions.

### A. Citizen Permissions

Citizens can:

- Submit complaints.
- View their own complaints.
- Access their complaint details.
- Track complaint progress.
- View their notifications.
- Mark their own notifications as read.
- View their citizen dashboard.

Citizens cannot perform administrative operations such as assigning complaints or managing departments.

### B. Administrator Permissions

Administrators can:

- View and review complaints.
- Change complaint statuses through permitted workflows.
- Manage departments.
- Manage field staff.
- Create assignments.
- Monitor complaint progress.
- View relevant notifications.
- Access reports and export report data.
- Manage other administrative functions provided by the application.

### C. Field Staff Permissions

Field staff can:

- View assignments allocated to them.
- Access associated complaint details.
- Update the progress of their assigned work.
- Provide progress information where supported.
- View their notifications.
- Mark their own notifications as read.
- Access their field staff dashboard.

Field staff cannot assign complaints to themselves or manage other users' assignments.

## 6.7 Authentication and Authorisation

Authentication and authorisation serve different purposes.

**Authentication** verifies who the user is.

**Authorisation** determines what the authenticated user is allowed to do.

For example, a field staff member may successfully log in and access the application. However, the backend must still verify that the field staff member owns an assignment before allowing an update to that assignment.

Similarly, a citizen may be authenticated but must not be allowed to retrieve another citizen's private complaint records.

This distinction is important because successful login does not automatically grant access to every application resource.

## 6.8 Ownership-Based Access Control

In addition to role-based permissions, MtaaSmart AI uses ownership checks to protect user-specific records.

### A. Complaint Ownership

Citizens should only access complaints belonging to their accounts through citizen-facing complaint endpoints.

The backend filters or validates complaint access using the authenticated user.

This prevents one citizen from accessing another citizen's private complaint information through the API.

### B. Assignment Ownership

Field staff can only update assignments associated with their own accounts.

The backend verifies assignment ownership before allowing protected assignment operations.

This prevents a field staff member from modifying another staff member's work.

### C. Notification Ownership

Notifications are associated with a recipient account.

The notification API retrieves notifications belonging to the authenticated user.

The mark-as-read operation also checks that the notification belongs to the requesting user.

If another user attempts to access a notification they do not own, the API returns a not-found response rather than exposing the notification record.

## 6.9 Backend Permission Enforcement

Django REST Framework provides permission mechanisms that help control access to API endpoints.

The backend applies authentication and role or ownership checks before protected operations are performed.

The general request process is:

```text
Incoming API request
         |
         v
JWT authentication
         |
         v
Is the user authenticated?
         |
     +---+---+
     |       |
    No      Yes
     |       |
     v       v
  Reject   Check role and
  request  resource ownership
              |
              v
       Is access permitted?
              |
          +---+---+
          |       |
         No      Yes
          |       |
          v       v
        Deny    Process request
        access  and return response
```

This ensures that access decisions are made by the backend rather than relying only on frontend restrictions.

## 6.10 Administrative and Django Staff Privileges

Django provides built-in user privilege attributes such as:

- `is_staff`
- `is_superuser`

These attributes are different from the application's custom `role` field.

The custom role field determines the user's role within MtaaSmart AI.

The `is_staff` attribute controls access to Django's administrative site, while `is_superuser` provides Django's unrestricted administrative permissions.

The application therefore distinguishes between a user being an application administrator and having Django superuser privileges.

These privileges should only be granted to accounts that require them.

## 6.11 Authentication and Access Control Testing

Authentication and access control were verified through backend tests and API operations.

Testing focused on:

- Successful authentication.
- Rejection of invalid credentials.
- Access to protected API endpoints.
- Role-based restrictions.
- Complaint ownership.
- Assignment ownership.
- Notification ownership.
- Protection against unauthorised record updates.

Examples of important access control scenarios include:

| Scenario | Expected behaviour |
|---|---|
| Unauthenticated user accesses a protected endpoint | Request is rejected. |
| Citizen accesses their own complaint | Access is permitted. |
| Citizen attempts to access another citizen's complaint | Access is denied. |
| Field staff accesses their own assignment | Access is permitted. |
| Field staff attempts to update another staff member's assignment | Access is denied. |
| User accesses their own notification | Access is permitted. |
| User attempts to mark another user's notification as read | Access is denied. |
| User attempts an operation outside their role | Access is denied. |

These checks help protect application data and maintain separation of responsibilities.

## 6.12 Security Considerations and Future Improvements

Although the application implements authentication and role-based access control, additional security measures are important before production deployment.

Potential improvements include:

1. Enforcing HTTPS for all production communication.
2. Reviewing JWT access-token and refresh-token expiry settings.
3. Implementing and testing a complete token refresh and logout strategy.
4. Reviewing browser token storage and protection against cross-site scripting (XSS).
5. Applying appropriate upload validation and file-size restrictions.
6. Configuring production environment variables securely.
7. Reviewing allowed hosts and CORS settings.
8. Introducing rate limiting for sensitive authentication endpoints.
9. Maintaining security logs and audit records.
10. Performing broader security testing before production deployment.

The current use of browser `sessionStorage` is an implementation detail, not a guarantee that tokens are protected against every browser-based attack.

## 6.13 Summary

MtaaSmart AI uses a custom Django user model, SimpleJWT authentication and backend-enforced role-based access control.

The three application roles—citizen, administrator and field staff—have different permissions based on their responsibilities.

Ownership checks provide additional protection for complaints, assignments and notifications.

Together, authentication, role-based permissions and ownership validation help ensure that users access only the application functionality and records they are authorised to use.

# 7. Complaint Management System

## 7.1 Introduction

The Complaint Management System is the central component of MtaaSmart AI. It provides the functionality required for citizens to report community problems and for administrators and field staff to manage those reports through a structured workflow.

The system supports the submission of complaint descriptions, reported locations and supporting images. It also incorporates AI-assisted analysis to help categorise complaints, identify potentially duplicated reports and recommend responsible departments.

The complaint management process connects several application components, including user accounts, departments, assignments, notifications, AI services and complaint status history.

## 7.2 Complaint Submission

Citizens submit community problems through the React-based Citizen Portal.

The submission process collects the information required to identify and understand a reported issue.

The complaint submission form supports information such as:

- Complaint title.
- Complaint description.
- Complaint category.
- Reported location.
- Latitude and longitude, where available.
- Supporting image, where provided.

The submitted information is sent to the Django REST API, where it is validated and processed.

After successful submission, the complaint is stored in PostgreSQL and assigned an initial status of `SUBMITTED`.

The citizen can then view the complaint through the My Complaints interface.

## 7.3 Complaint Validation

Complaint validation helps ensure that submitted records contain the information required by the application.

Validation takes place through the backend and its serializers and application services.

The system checks submitted data before creating a complaint record.

Examples of validation considerations include:

- Required complaint information.
- Valid category values.
- Correctly formatted submitted data.
- Image file validation and size restrictions.
- Valid location information where required.
- Authenticated access to the submission endpoint.

The backend remains responsible for validating requests even when the frontend also provides form validation.

This prevents users from bypassing frontend restrictions by sending requests directly to the API.

## 7.4 Complaint Categories

MtaaSmart AI uses categories to organise reports according to the type of community problem.

The supported categories are:

| Category | Description | Example |
|---|---|---|
| WATER | Water supply and leakage problems. | Broken water pipes and leaking public taps. |
| DRAINAGE | Drainage-related problems. | Blocked drainage channels and flooding risks. |
| ROADS | Road and infrastructure problems. | Potholes and damaged road surfaces. |
| WASTE | Waste management problems. | Illegal dumping and accumulated waste. |
| HEALTH | Public health concerns. | Unsanitary public conditions. |
| LIGHTING | Public lighting problems. | Faulty streetlights. |
| ENVIRONMENT | Environmental concerns. | Overgrown vegetation and environmental hazards. |
| OTHER | Problems outside the other categories. | Issues without a suitable existing category. |

These categories support complaint organisation, AI analysis, department recommendations and reporting.

## 7.5 Complaint Identification and Tracking

After submission, complaints are stored as individual database records.

The system uses complaint identifiers to distinguish records and support retrieval.

Citizens can access their own complaints through the My Complaints interface.

The complaint listing provides information such as:

- Complaint reference.
- Complaint title.
- Category.
- Current status.
- Associated department, where applicable.
- Submission date.
- Available actions.

Selecting a complaint allows the citizen to view additional information about the report.

Complaint tracking provides visibility into the progress of submitted reports without requiring citizens to contact administrators manually for every update.

## 7.6 Complaint Status Management

The complaint lifecycle defines how a submitted report progresses through the application.

The implemented statuses include:

| Status | Meaning |
|---|---|
| SUBMITTED | The complaint has been submitted by a citizen. |
| UNDER_REVIEW | The complaint is undergoing administrative review. |
| ASSIGNED | The complaint has been allocated to field staff. |
| IN_PROGRESS | Work on the complaint has started. |
| RESOLVED | Field staff have reported that the work has been completed. |
| CLOSED | The complaint has been formally closed by an administrator. |
| REJECTED | The complaint has been rejected following review. |
| REOPENED | A previously resolved or closed complaint has been reopened for further attention. |

The system uses controlled status transitions rather than allowing arbitrary status changes.

This helps maintain a consistent workflow and ensures that users perform only the operations permitted by their roles.

## 7.7 Complaint Review and Administrative Processing

Administrators review complaints after submission.

The review process allows administrators to examine the complaint information and determine the appropriate next action.

The administrator can:

- View complaint descriptions and reported locations.
- Inspect uploaded images.
- Review complaint categories.
- Examine available AI analysis results.
- Review potential duplicate warnings.
- Select an appropriate department.
- Assign eligible complaints to field staff.
- Reject complaints where appropriate.
- Monitor complaint progress.

The administrator remains responsible for reviewing AI suggestions and making operational decisions.

## 7.8 Complaint Assignment Integration

Complaint management is connected to the assignment management module.

When an administrator decides that a complaint requires field intervention, the complaint can be assigned to an appropriate field staff member.

The assignment process involves:

1. Selecting the complaint.
2. Identifying the responsible department.
3. Selecting an eligible field staff member.
4. Providing assignment information and a due date where applicable.
5. Submitting the assignment request.
6. Validating the request in the backend.
7. Creating the assignment record.
8. Updating the complaint to `ASSIGNED`.
9. Generating relevant notifications.

The field staff member can then access the assignment through their portal.

Detailed assignment creation, validation and ownership rules are documented in Section 7.8, Assignment Management.

## 7.9 Complaint Status History

The system maintains complaint status history to provide a record of progress.

When a complaint status changes, the relevant history information is recorded.

Depending on the operation, a history entry may contain:

- The associated complaint.
- The previous status.
- The new status.
- The user responsible for the change.
- Additional notes.
- The date and time of the change.

Status history provides a way to review how a complaint has progressed from submission to its current state.

It also supports transparency by making relevant progress information available to users with appropriate access.

## 7.10 Complaint Notifications

Complaint management is integrated with the notification system.

Important complaint events can generate notifications for relevant users.

Examples include:

- Complaint submission.
- Complaint review.
- Complaint assignment.
- Work starting.
- Complaint resolution.
- Complaint closure.
- Complaint rejection.
- Complaint reopening.

Citizens receive relevant updates about their reports, field staff receive assignment notifications, and administrators receive relevant operational notifications.

The notification service handles notification creation and the notification interface allows users to view and manage their notifications.

The notification implementation is documented in Section 8.

## 7.11 Complaint Data and AI Analysis

MtaaSmart AI incorporates AI-assisted analysis into complaint processing.

The implemented AI functionality includes:

### A. Text Classification

The system analyses complaint descriptions and suggests a relevant category.

This helps identify the type of issue being reported.

### B. Image Recognition

Uploaded complaint images are analysed using the CLIP image recognition model.

The model compares the image with descriptions representing the supported complaint categories and returns relative similarity scores.

### C. Duplicate Detection

The system compares complaint descriptions and considers geographical distance and the age of existing complaints to identify potentially similar reports.

### D. Department Recommendations

The system uses complaint category information to suggest a department responsible for handling the issue.

These results provide additional information during complaint review.

They do not replace administrator judgement or guarantee that a complaint has been categorised correctly.

Detailed AI implementation and limitations are discussed in the dedicated AI section of this documentation.

## 7.12 Complaint Resolution and Closure

The complaint resolution process distinguishes between work reported as completed and formal administrative closure.

When field staff complete the assigned work, they can update the complaint to `RESOLVED` through the permitted workflow.

The administrator can then review the reported progress and formally close the complaint.

The distinction is important because a field staff update does not automatically confirm that the issue has been satisfactorily resolved.

When the complaint is formally closed, its associated active assignment is also marked as completed.

This maintains consistency between complaint status and assignment status.

## 7.13 Complaint Rejection and Reopening

The system supports alternative complaint outcomes.

### A. Rejection

An administrator can reject a complaint following review where the complaint does not meet the requirements for further processing.

The rejection is recorded through the complaint status workflow, and the relevant notification can be generated.

### B. Reopening

A previously resolved or closed complaint may require further attention.

The reopening workflow allows the complaint to return to the appropriate stage for additional review or action.

This provides a way to handle situations where the reported problem has not been adequately addressed or requires further intervention.

## 7.14 Complaint Management Testing

Complaint management functionality was verified through backend tests and frontend operations.

Testing covered areas such as:

- Complaint submission.
- Complaint data validation.
- Complaint category handling.
- Complaint status changes.
- Complaint status history.
- Complaint ownership restrictions.
- Complaint assignment integration.
- Notification generation.
- AI analysis integration.
- Complaint resolution and closure workflows.

The backend automated test suite was used to verify business logic and API behaviour, while frontend verification checked that users could submit, view and track complaints through the application interfaces.

Detailed test cases and results are presented in the testing section.

## 7.15 Summary

The Complaint Management System provides the central workflow for MtaaSmart AI.

It allows citizens to submit and track community problems while enabling administrators to review reports, manage assignments and monitor progress.

Field staff can access assigned work and report progress through their portal.

The integration of AI-assisted analysis, status history and notifications provides additional support for organising complaints and maintaining visibility throughout the reporting and resolution process.

# 8. Notification System

## 8.1 Purpose of the Notification System

The notification system keeps users informed about important events throughout the complaint lifecycle.

When a citizen submits a complaint, receives a status update or has a complaint assigned to a department, the system generates a notification. Field staff members also receive notifications when complaints are assigned to them.

The system reduces the need for users to repeatedly check complaint records to discover changes.

Its main responsibilities include:

- Generating notifications when important events occur.
- Delivering notifications to the correct users.
- Retrieving notifications belonging to the authenticated user.
- Tracking whether notifications have been read.
- Counting unread notifications.
- Preventing users from accessing or modifying other users' notifications.

## 8.2 Notification Database Model

The notification model is implemented in:

`notifications/models.py`

It stores the information required to identify a notification, its recipient and the complaint associated with the event.

The implemented fields are:

| Field | Purpose |
|---|---|
| recipient | Identifies the user receiving the notification. |
| complaint | Links the notification to the related complaint. |
| title | Stores the notification heading. |
| message | Stores the notification content. |
| notification_type | Identifies the event that generated the notification. |
| is_read | Tracks whether the notification has been read. |
| created_at | Records when the notification was created. |

The `recipient` field references the configured user model through `settings.AUTH_USER_MODEL`, while the `complaint` field references the complaint model.

The `is_read` field is a BooleanField with a default value of `False`. Therefore, newly created notifications are initially unread.

The `created_at` field uses `auto_now_add=True`, allowing Django to record the creation timestamp automatically.

The model also provides a string representation using the notification title and recipient.

## 8.3 Notification Types

The system uses predefined notification types to distinguish between different complaint events.

| Notification Type | Meaning |
|---|---|
| `COMPLAINT_SUBMITTED` | A citizen has submitted a complaint. |
| `COMPLAINT_REVIEWED` | A complaint has been reviewed. |
| `COMPLAINT_ASSIGNED` | A complaint has been assigned. |
| `WORK_STARTED` | Work on a complaint has started. |
| `COMPLAINT_RESOLVED` | A complaint has been marked as resolved. |
| `COMPLAINT_CLOSED` | A complaint has been closed. |
| `COMPLAINT_REJECTED` | A complaint has been rejected. |
| `COMPLAINT_REOPENED` | A complaint has been reopened. |

Using predefined notification types makes it easier for the backend and frontend to identify and display the event represented by each notification.

## 8.4 Reusable Notification Service

Notification creation is centralised in:

`notifications/services.py`

The project implements a reusable function called `create_notification()`.

It accepts the following keyword-only arguments:

- `recipient`
- `complaint`
- `title`
- `message`
- `notification_type`

The function creates a Notification database record using `Notification.objects.create()` and returns the newly created notification.

Centralising notification creation provides several benefits:

1. It avoids repeating database creation logic in multiple application modules.
2. It provides a consistent method of creating notifications.
3. It makes notification functionality reusable.
4. It simplifies future maintenance and testing.

The complaint submission, complaint status management and assignment services use this shared notification service.

## 8.5 Notification Generation During the Complaint Lifecycle

Notifications are generated when important complaint events occur.

| Complaint Event | Notification Recipient | Notification Type |
|---|---|---|
| Complaint submitted | Citizen | `COMPLAINT_SUBMITTED` |
| Complaint reviewed | Citizen | `COMPLAINT_REVIEWED` |
| Complaint assigned | Citizen | `COMPLAINT_ASSIGNED` |
| Complaint assigned | Assigned field staff | `COMPLAINT_ASSIGNED` |
| Work started | Citizen | `WORK_STARTED` |
| Complaint resolved | Citizen | `COMPLAINT_RESOLVED` |
| Complaint closed | Citizen | `COMPLAINT_CLOSED` |
| Complaint rejected | Citizen | `COMPLAINT_REJECTED` |
| Complaint reopened | Citizen | `COMPLAINT_REOPENED` |

Assignment creation generates two separate notifications:

- The assigned field staff member is informed about the new responsibility through the assignment service.
- The citizen is informed about the assignment through the complaint status management process.

The messages generated by the complaint status service follow a consistent structure:

`Your complaint "[complaint title]" has been updated to [status display].`

This keeps users informed as their complaints progress through the system.

## 8.6 Notification Serializer

The notification serializer is implemented in:

`notifications/serializers.py`

It uses Django REST Framework's `ModelSerializer` to convert notification model instances into API response data.

The serializer exposes:

- `id`
- `recipient`
- `complaint`
- `title`
- `message`
- `notification_type`
- `is_read`
- `created_at`

The `id`, `recipient` and `created_at` fields are read-only.

In particular, the recipient is controlled by the backend rather than being freely selected by an API user. This helps prevent users from changing the ownership of notification records through API requests.

## 8.7 Notification API Views

The notification API views are implemented in:

`notifications/views.py`

The application provides three main views.

### A. NotificationListView

This view allows authenticated users to retrieve their notifications.

It uses DRF's `ListAPIView` and requires `IsAuthenticated` permission.

Its `get_queryset()` method filters notification records using:

`recipient=self.request.user`

Notifications are ordered by creation time, with the newest appearing first.

This ensures that users retrieve only notifications addressed to their own accounts.

### B. MarkNotificationAsReadView

This view allows a user to mark one of their notifications as read.

It uses DRF's `APIView` and requires authentication.

The view retrieves a notification using both its primary key and the authenticated user as its recipient:

`get_object_or_404(Notification, pk=pk, recipient=request.user)`

If the notification belongs to the authenticated user, the view updates:

`is_read=True`

It saves only the `is_read` field using `update_fields`.

The updated notification is then returned through the serializer.

If the notification does not exist or belongs to another user, the lookup returns HTTP 404.

This recipient-filtered lookup prevents users from modifying notifications belonging to other accounts.

### C. UnreadNotificationCountView

This view returns the number of unread notifications belonging to the authenticated user.

It filters notifications using:

- The authenticated user as recipient.
- `is_read=False`.

It then counts the matching records.

The API response follows this structure:

`{"unread_count": 0}`

The returned value changes as new notifications are created or existing notifications are marked as read.

## 8.8 Notification API URLs

The notification routes are defined in:

`notifications/urls.py`

The implemented endpoints are:

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/notifications/` | Retrieve the authenticated user's notifications. |
| GET | `/notifications/unread-count/` | Retrieve the user's unread notification count. |
| PATCH | `/notifications/<int:pk>/read/` | Mark one of the user's notifications as read. |

The notification routes are registered under the `/notifications/` prefix in the project's root URL configuration.

## 8.9 Notification Administration

The notification model is registered in:

`notifications/admin.py`

A customised `NotificationAdmin` class makes notification records easier to inspect through the Django administration interface.

The administration configuration includes:

- **list_display:** title, recipient, complaint, notification type, read status and creation time.
- **list_filter:** notification type, read status and creation time.
- **search_fields:** title, message and recipient username.
- **list_editable:** read status.
- **ordering:** newest notifications first.

This makes it easier for administrators and developers to inspect notification records during testing and system maintenance.

## 8.10 Database Migration

During implementation, `COMPLAINT_REJECTED` was added to the notification type choices.

Django generated a migration to record the model change:

`0002_alter_notification_notification_type`

The migration was applied successfully.

The migration history was verified as follows:

- `0001_initial` — applied.
- `0002_alter_notification_notification_type` — applied.

This confirmed that the notification database schema was up to date with the model definition.

## 8.11 Notification Security

The notification API uses authentication and recipient-based filtering to protect user-specific notification data.

The implemented security controls include:

1. All three notification views require authenticated access.
2. The notification list returns only records belonging to the authenticated user.
3. The unread count includes only the authenticated user's unread notifications.
4. The mark-as-read endpoint checks both the notification ID and its recipient.
5. The recipient field is read-only in the serializer.

An important security test involved attempting to mark another user's notification as read.

An authenticated citizen attempted to access a notification belonging to a field staff member. The request returned HTTP 404 because the notification did not belong to the authenticated user.

This verified that the endpoint does not allow cross-user notification access through an ID lookup.

## 8.12 Testing the Notification Lifecycle

The notification system was tested using Django's application shell and Django REST Framework's `APIClient`.

The tests followed the complaint lifecycle and checked whether the expected notifications were generated for the relevant users.

The main test complaint was:

| Property | Value |
|---|---|
| Complaint ID | 5 |
| Title | Broken public water tap |
| Category | OTHER |
| Location | Test Community, Nairobi |
| Reported by | `test_citizen` |

The complaint progressed through the following events:

1. Complaint submitted.
2. Complaint reviewed.
3. Complaint rejected.
4. Complaint reopened.
5. Complaint reviewed again.
6. Complaint assigned to field staff.
7. Citizen notified about the assignment.
8. Work started.
9. Complaint resolved.
10. Complaint closed.

The test verified that notification records were created with the expected notification types and recipients.

## 8.13 Verified Notification Test Results

The lifecycle test produced ten notifications associated with complaint ID 5.

| Recipient | Number of Notifications |
|---|---:|
| Citizen (`test_citizen`) | 9 |
| Field staff (`test_field_staff`) | 1 |
| **Total** | **10** |

The test also confirmed that these notifications were initially unread.

Additional API tests produced the following results:

| Test | Verified Result |
|---|---|
| Retrieve notifications as citizen | HTTP 200 |
| Number of records returned in that test | 11 |
| Retrieve unread notification count | HTTP 200 |
| Initial unread count | 10 |
| Mark an owned notification as read | HTTP 200 |
| Notification `is_read` after update | `True` |
| Unread count after marking it read | 9 |
| Attempt to mark another user's notification as read | HTTP 404 |

The citizen's notification list returned 11 records because the account also had a notification unrelated to the ten records associated with complaint ID 5.

The test further confirmed that the citizen's notification response did not include the field staff member's assignment notification.

These results demonstrate that notification generation, recipient filtering, unread-count retrieval and read-status updates were functioning as expected during testing.

A separate targeted test also verified that the administrator receives a `WORK_STARTED` notification when field staff begin working on an assigned complaint. This confirmed that administrators are informed when work progresses beyond the assignment stage.

## 8.14 Frontend Notification Integration

The notification backend is integrated with the React frontend.

Notifications are available through the role-specific portals, allowing users to view updates relevant to their accounts.

The implemented frontend functionality includes:

**Citizen portal**

- A Notifications page for viewing complaint-related updates.
- An unread notification indicator.
- The ability to mark notifications as read.

**Field staff portal**

- A Notifications page for viewing assignment-related updates.
- An unread notification indicator.
- The ability to mark notifications as read.

**Administrator portal**

- A Notifications page for viewing notifications associated with the administrator's account.
- Notifications about relevant complaint activities, including when field staff start working on an assigned complaint.

The frontend retrieves notification data from the backend API. Recipient filtering remains enforced by the backend, ensuring that the frontend cannot retrieve another user's notifications simply by changing its request.

## 8.15 Challenges and Important Implementation Lessons

The notification implementation demonstrated several important backend development concepts.

**Reusable service functions**

The shared `create_notification()` function avoids duplicating database creation logic across different application modules.

**Authentication and ownership**

Authentication alone is not enough to protect user-specific data. The backend must also verify that the requested record belongs to the authenticated user.

**HTTP 404 for inaccessible records**

The mark-as-read endpoint uses a recipient-filtered lookup. Returning 404 for another user's notification prevents the endpoint from revealing that the notification exists.

**Database migrations**

Adding a new notification type required updating the model and applying the corresponding migration.

**API testing**

Testing the notification model alone would not have been sufficient. The API endpoints also needed to be tested for authentication, recipient filtering, ownership and unread-count behaviour.

## 8.16 Implementation Status

The notification system has been implemented and integrated with the frontend.

Completed functionality includes:

- Notification database model.
- Predefined notification types.
- Reusable notification creation service.
- Notification serializer.
- Authenticated notification listing.
- Mark-as-read endpoint.
- Unread notification count endpoint.
- Recipient-based access control.
- Django administration integration.
- Database migration for the rejection notification type.
- Notification generation throughout the complaint lifecycle.
- Citizen and field staff notification pages.
- Frontend unread notification indicators.
- API verification and cross-user access testing.

The notification system provides a central communication mechanism that keeps citizens, field staff and administrators informed about relevant complaint activities.


# 9. API Architecture and Backend Communication

## 9.1 Purpose of the API Layer

MtaaSmart AI uses Django REST Framework (DRF) to expose backend functionality through HTTP API endpoints.

The API layer provides the communication interface between the Django backend and the React frontend.

Instead of allowing the frontend to communicate directly with the database, requests are sent to the backend. Django processes the requests, applies authentication and permission checks, executes the relevant business logic, interacts with PostgreSQL when necessary and returns structured responses.

This architecture separates the user interface from application logic and database operations.

It also allows the backend and frontend to be developed and maintained as separate components while communicating through defined API interfaces.

## 9.2 Overall Application Communication Architecture

The application uses a client-server architecture consisting of the following components:

1. **React frontend:** Provides the user interface for citizens, administrators and field staff.
2. **Axios HTTP client:** Sends HTTP requests from the frontend to the backend API.
3. **Django REST Framework:** Receives API requests and handles request processing.
4. **Authentication and permissions:** Verify user identity and determine access rights.
5. **Application services:** Execute business logic such as complaint submission, assignment creation and status changes.
6. **PostgreSQL database:** Stores application records, including users, complaints, assignments and notifications.

The backend returns API responses to the frontend, which uses the returned data to update the user interface.

## 9.3 How an API Request Is Processed

A typical API request follows this sequence:

1. A user performs an action through the React frontend.
2. The frontend sends an HTTP request using Axios.
3. Axios sends the request to the configured backend API base URL.
4. Django receives the request through its URL configuration.
5. The URL configuration directs the request to the appropriate API view.
6. The view checks authentication and permissions where required.
7. Incoming data is validated through a serializer where applicable.
8. The view calls the relevant application service or business logic.
9. The service performs the required operations and interacts with PostgreSQL when necessary.
10. The view returns an HTTP response, often containing serialized data.
11. Axios receives the response, and the frontend updates the relevant interface.

This structure gives each component a defined responsibility and keeps database operations within the backend.

## 9.4 Role of Django REST Framework

Django REST Framework provides the tools used to build the project's API layer.

Important components used in the backend include:

**API Views**

Views receive HTTP requests and determine how the backend should respond.

The notification implementation, for example, uses:

- `generics.ListAPIView` for retrieving notification lists.
- `APIView` for marking notifications as read and retrieving unread counts.

Other application views handle functionality such as complaint management, assignments and user-related operations.

**Serializers**

Serializers convert Django model instances into data that can be returned through an API.

They also validate incoming data and control which fields can be exposed or modified through API requests.

The `NotificationSerializer` is one example.

**Permissions**

Permissions control whether a request is allowed to access a particular view or operation.

The notification endpoints use `IsAuthenticated` to require authenticated users.

Additional role and ownership checks enforce application-specific access restrictions.

**API Responses**

Views return structured responses with appropriate HTTP status codes.

For example, a successful notification retrieval returns HTTP 200.

## 9.5 HTTP Methods and Their Responsibilities

The backend uses HTTP methods to communicate the intended operation.

| HTTP Method | General Purpose |
|---|---|
| GET | Retrieve information. |
| POST | Create a resource or submit data. |
| PATCH | Partially update an existing resource. |
| PUT | Replace an existing resource. |
| DELETE | Remove a resource where deletion is supported. |

For example, the notification API uses GET to retrieve notifications and PATCH to mark a notification as read.

Not every HTTP method is implemented for every resource. The supported operations depend on the individual API view.

## 9.6 Authentication and JWT

MtaaSmart AI uses Django REST Framework together with SimpleJWT to support token-based authentication.

JWT stands for JSON Web Token.

The authentication process follows these steps:

1. A user submits their login credentials through the frontend.
2. The backend verifies the credentials.
3. The authentication system issues tokens when authentication succeeds.
4. The frontend retains the access token for authenticated API communication.
5. Axios includes the access token in requests to protected endpoints.
6. The backend validates the token and identifies the authenticated user.
7. The relevant permissions and business rules are applied before the requested operation is performed.

The project uses the access token in the HTTP Authorization header with the Bearer token scheme.

The access token allows the client to make authenticated requests without sending the user's password with every request.

The project also applies role-based access control to determine which operations the authenticated user can perform.

## 9.7 React Frontend and Axios Integration

The React frontend communicates with the Django backend using Axios.

The configured API base URL during local development is:

`http://127.0.0.1:8000`

The frontend uses this base URL when communicating with the backend API.

An Axios request interceptor attaches the stored access token to outgoing requests when a token is available.

The token is retrieved from browser `sessionStorage` using the `accessToken` key.

This allows authenticated requests to carry the user's identity without requiring each component to manually construct the Authorization header.

The frontend uses API responses to display and update application information, including:

- Complaint records and complaint status.
- Assignment information.
- Department information.
- Field staff information.
- Notifications and unread notification counts.
- Dashboard statistics.
- Report data.

This integration allows the React interface to communicate with the backend without directly accessing the PostgreSQL database.

The configured local API address is intended for development. A production deployment would require an appropriately configured backend URL and secure deployment settings.

## 9.8 API Security and Access Control

The API layer is an important security boundary.

MtaaSmart AI applies authentication and permission checks before allowing users to access protected functionality.

Examples from the implemented notification API include:

- Requiring authentication before retrieving notifications.
- Filtering notification records by the authenticated user.
- Restricting notification updates to their rightful recipients.
- Preventing clients from changing the notification recipient through the serializer.

The complaint and assignment services also enforce role-based business rules.

For example, only authorised administrators can create assignments, while field staff members can update complaint progress only when they own the relevant active assignment.

This means security is not limited to checking whether someone is logged in. The backend also checks what that person is authorised to do.

## 9.9 Service Layer and API Views

The project separates request handling from business logic through reusable service functions.

Examples include:

| Service | Responsibility |
|---|---|
| `submit_complaint()` | Handles complaint submission. |
| `change_complaint_status()` | Validates and processes complaint status changes. |
| `create_assignment()` | Validates and creates complaint assignments. |
| `create_notification()` | Creates notification records. |

This separation provides several benefits:

- Keeps API views easier to maintain.
- Reduces repeated business logic.
- Allows services to be reused by different parts of the application.
- Makes business rules easier to test.
- Keeps database operations organised.

The API views handle incoming requests and responses, while the service layer handles the corresponding application operations.

## 9.10 Implemented Notification API Endpoints

The notification application provides three verified endpoints.

| Method | Endpoint | Function |
|---|---|---|
| GET | `/notifications/` | Retrieves notifications belonging to the authenticated user. |
| GET | `/notifications/unread-count/` | Returns the number of unread notifications. |
| PATCH | `/notifications/<int:pk>/read/` | Marks an owned notification as read. |

These endpoints are consumed by the frontend notification interfaces and were tested using Django REST Framework's `APIClient`.

The tests confirmed successful responses and the expected access restrictions.

## 9.11 API Testing Approach

The backend has been tested using a combination of Django's application shell, automated Django tests and Django REST Framework's `APIClient`.

The application shell was useful for inspecting database records, creating test scenarios and executing service functions.

The API client was used to simulate HTTP requests and verify how the backend responds.

The testing process included:

- Authenticating as different user roles.
- Retrieving notifications.
- Checking unread notification counts.
- Marking notifications as read.
- Testing access to records owned by another user.
- Checking response status codes.
- Inspecting database records after API operations.

For API tests using the default `testserver` host, the test configuration used an appropriate `ALLOWED_HOSTS` override:

`override_settings(ALLOWED_HOSTS=['testserver'])`

This allowed test requests to use the test client host without permanently changing the project's normal host configuration.

## 9.12 HTTP Response Codes Observed

The notification API tests verified the following response codes:

| HTTP Status | Meaning | Example |
|---|---|---|
| 200 | OK | Notification retrieval and successful read-status update. |
| 404 | Not Found | Attempt to access another user's notification through the ownership-filtered endpoint. |

HTTP status codes help clients understand whether an operation succeeded or why a requested resource could not be retrieved.

Other API operations may return additional status codes depending on the request, validation results, authentication state and endpoint implementation.

## 9.13 Frontend and Backend Integration

The React frontend and Django REST backend have been integrated.

The implemented integration supports the three main application roles:

**Citizen interface**

- Submitting complaints.
- Viewing submitted complaints.
- Tracking complaint status.
- Viewing complaint details and AI analysis results.
- Receiving and reading notifications.

**Administrator interface**

- Viewing dashboard statistics.
- Managing complaints.
- Reviewing and assigning complaints.
- Managing departments and field staff.
- Viewing notifications.
- Receiving notifications about relevant complaint      activities, including when field staff start working on assigned complaints.
- Accessing reports and exporting report data.

**Field staff interface**

- Viewing assignments.
- Accessing assigned complaint details.
- Updating complaint progress.
- Viewing notifications.

These interfaces communicate with the backend through API requests. The backend remains responsible for enforcing permissions, validating operations and maintaining database consistency.

## 9.14 Current API Implementation Status

The API architecture has been implemented and integrated with the React frontend.

Completed functionality includes:

- Django REST Framework API architecture.
- JWT-based authentication using SimpleJWT.
- Role-based access control.
- Serializer-based data handling.
- Authenticated API views.
- Reusable application service functions.
- Axios-based frontend communication.
- Access token attachment through an Axios request interceptor.
- Complaint, assignment and notification integration.
- User-specific notification retrieval.
- API testing using Django REST Framework's `APIClient`.
- Verification of authentication and record ownership restrictions.
- Administrator notification integration for relevant complaint activities.

The notification endpoints described in this section are specific verified examples of the API implementation. Other application endpoints are documented within their respective feature sections rather than presenting an unverified endpoint inventory.

The API layer provides the communication foundation for MtaaSmart AI, allowing the React frontend to interact with backend functionality while keeping application logic, security checks and database operations within Django.



# 10. Database Architecture and Data Management

## 10.1 Introduction

MtaaSmart AI uses PostgreSQL as its relational database management system.

The database stores the application's persistent information, including:

- User accounts.
- Departments.
- Complaints.
- Assignments.
- Complaint status history.
- Notifications.

Django communicates with PostgreSQL through its database configuration and Object-Relational Mapper (ORM).

The ORM allows the application to work with database records through Python models and querysets instead of requiring raw SQL for every database operation.

This provides a structured way to manage application data while maintaining relationships between different entities.

## 10.2 Why PostgreSQL Was Selected

PostgreSQL was selected instead of SQLite because MtaaSmart AI is designed as a multi-user application with related data and several connected business processes.

The selection was based on the following considerations:

**Relational data management**

The system contains related records. For example, a complaint is associated with the citizen who reported it and can also be linked to a department, assignments, status history and notifications.

A relational database is suitable for managing these relationships.

**Data integrity**

PostgreSQL supports constraints and relational integrity mechanisms that help maintain consistent data.

**Transaction support**

The application uses database transactions when processing operations that involve multiple related changes.

For example, assignment creation involves creating an assignment record, updating complaint information and changing the complaint status.

**Concurrent access**

The system is intended to support different users interacting with the application. PostgreSQL provides database capabilities suitable for applications with concurrent database operations.

**Advanced database capabilities**

PostgreSQL provides features that can support future reporting, filtering, analytics and more complex data queries.

## 10.3 PostgreSQL Setup Using Docker

PostgreSQL was configured in a Docker container rather than being managed as a database installation directly on the Windows host.

The development database container uses the following configuration:

| Configuration | Value |
|---|---|
| Container name | `mtaasmart-db-v2` |
| Docker image | `postgres:18` |
| Database name | `mtaasmart_db` |
| Container port | `5432` |
| Host port | `5433` |

Using Docker provides an isolated database environment and allows PostgreSQL to be managed independently of the Django application.

It also makes the local development environment easier to reproduce and maintain.

The Docker container hosts the database, while the Django backend runs separately and connects to it through the exposed host port.

## 10.4 Understanding Docker Port Mapping

The PostgreSQL container listens on port 5432 internally.

The Windows host exposes the database through port 5433.

The configured port mapping is:

`5433:5432`

This follows the format:

`HOST_PORT:CONTAINER_PORT`

Therefore:

- `5433` is the port exposed on the Windows host.
- `5432` is the port PostgreSQL listens on inside the container.

The Django application connects through:

`localhost:5433`

This arrangement allows the host-based Django application to communicate with PostgreSQL running inside Docker.

## 10.5 Database Connection Configuration

The Django backend is configured to connect to the PostgreSQL database through its database settings.

The connection uses the following information:

| Configuration | Value |
|---|---|
| Database engine | PostgreSQL |
| Database name | `mtaasmart_db` |
| Host | `localhost` |
| Host port | `5433` |
| Database username | Configured through environment settings |
| Database password | Configured through environment settings |

Database credentials are kept outside the application source code through environment-based configuration.

This separates application logic from sensitive configuration values and helps prevent credentials from being committed to a public Git repository.

Actual database passwords and other secrets should never be included in technical documentation or source control.

## 10.6 Django Object-Relational Mapper (ORM)

Django's ORM provides the interface between Python application code and PostgreSQL.

Instead of manually writing SQL for every database operation, the application uses Django models and querysets.

For example, the notification application uses:

`Notification.objects.create()`

to create a notification record.

It also uses queries such as:

`Notification.objects.filter(recipient=request.user, is_read=False).count()`

to retrieve and count unread notifications belonging to the authenticated user.

These examples demonstrate how Django translates Python ORM operations into database queries.

The ORM also supports filtering, ordering, relationships and database updates through a consistent Python interface.

## 10.7 Database Relationships

The application contains several related data entities.

The main relationships include:

**User and Complaint**

A complaint is associated with the citizen who reported it.

**Department and Complaint**

A complaint can be associated with the department responsible for handling it.

**Complaint and Assignment**

Assignment records connect complaints to the field staff members responsible for handling them.

**User and Assignment**

Assignments identify the field staff member responsible for a particular complaint.

**Complaint and Status History**

Status history records changes in a complaint's progress over time.

**User and Notification**

Each notification has a recipient who determines which user can retrieve it.

**Complaint and Notification**

Notifications are linked to the complaint associated with the event.

These relationships allow the application to maintain connected records of community issues, responsible departments, assigned staff and complaint progress.

## 10.8 Database Transactions

Transactions are important because some application operations involve multiple related database changes.

The project uses Django's `transaction.atomic` in important business processes, including assignment creation.

The complaint status service also uses transaction management.

A transaction groups database operations so that they can be committed together or rolled back when an error occurs within the transaction.

For example, assignment creation involves creating an assignment record and updating the associated complaint. Using a transaction helps prevent these related database changes from being left in a partially completed state if an operation fails.

This improves the consistency of the application's database records.

## 10.9 Database Row Locking

The project uses Django's `select_for_update()` when processing assignment creation.

Within the `create_assignment()` service, this operation requests a database-level lock on the selected complaint record inside an active transaction.

The purpose is to prevent competing transactions from simultaneously modifying the same complaint record during assignment creation in ways that could produce inconsistent results.

PostgreSQL supports this row-locking mechanism, making it suitable for the project's database configuration.

Row locking works together with transaction management: the lock protects the selected record during the transaction, while the transaction controls how related database changes are committed or rolled back.

This operation requests a database-level lock on selected rows within an active transaction.

The purpose is to prevent competing transactions from simultaneously modifying the same complaint record in ways that could produce inconsistent results.

This is particularly useful when handling complaint status changes and assignment creation.

PostgreSQL supports this row-locking mechanism, making it suitable for the project's database configuration.

Row locking works together with transaction management: the lock protects selected records during the transaction, while the transaction controls how the related database changes are committed or rolled back.

## 10.10 Database Migrations

Django migrations manage changes to the database schema as application models evolve.

When a model is changed, Django can generate a migration describing the required schema update.

The migration is then applied to the database to bring its structure in line with the model definition.

The notification application provides a verified example:

- `0001_initial` — initial notification model migration.
- `0002_alter_notification_notification_type` — updated notification type choices.

Both migrations were confirmed as applied.

Migration management helps keep the database structure aligned with the Django model definitions throughout development.

## 10.11 Database Connection and System Verification

The PostgreSQL connection was tested successfully during backend setup.

The project also passed Django's system checks during development.

One recorded check returned:

`System check identified no issues (0 silenced).`

This indicated that Django did not identify configuration or model-related system-check problems at that point.

System checks and database connection tests serve different purposes: a successful Django system check does not, by itself, prove that every database operation works correctly. Database connectivity and application operations must also be tested.

## 10.12 Benefits of the Database Architecture

The selected database architecture provides several benefits:

- Persistent storage for application records.
- Structured relationships between application entities.
- Transaction support for multi-step database operations.
- Row-level locking for selected concurrent operations.
- Better organisation of complaint and assignment data.
- A foundation for reporting and analytics.
- Separation of the database environment from the Django application through Docker.
- A maintainable foundation for future development.

## 10.13 Implementation Status

The PostgreSQL database has been configured and connected successfully to the Django backend.

The local development database runs in Docker, while the Django application uses its ORM and migration system to manage persistent data.

The project also implements transaction management and row locking in important business operations.

The database supports the implemented complaint management, assignment management, notification, user management and reporting functionality.

It also provides the data foundation used by the application's AI-assisted complaint analysis features.

The current Docker configuration represents the local development environment. A production deployment would require separate infrastructure planning, secure database configuration, backup procedures, monitoring and appropriate access controls.

The database also stores the complaint records and associated information used by the system's AI analysis and reporting functionality.

# 11. Security, Authentication and Authorisation

## 11.1 Introduction

Security is an important part of MtaaSmart AI because the application manages user accounts, community complaints, assignments and personal notification records.

The backend must ensure that users can only perform operations permitted by their roles and access information they are authorised to view.

MtaaSmart AI implements several security mechanisms, including:

- User authentication.
- JSON Web Token (JWT) authentication support.
- Role-based access control.
- Django REST Framework permissions.
- Record ownership checks.
- Assignment ownership validation.
- Read-only serializer fields.
- Database transactions and row locking for data integrity.

These mechanisms work together to protect application data and enforce the business rules governing complaint management.

## 11.2 Authentication

Authentication is the process of verifying the identity of a user.

MtaaSmart AI uses Django authentication together with Django REST Framework and SimpleJWT.

The authentication process follows these steps:

1. A user provides login credentials through the frontend.
2. The backend verifies the credentials.
3. The authentication system issues the appropriate tokens when authentication succeeds.
4. The client sends the access token when making protected API requests.
5. The backend validates the token and identifies the authenticated user.
6. The backend applies the relevant permissions and business rules.

This allows the backend to establish who is making a request before determining whether the requested operation is permitted.

## 11.3 JSON Web Token Authentication

The project includes `djangorestframework-simplejwt` to support JWT authentication.

A JSON Web Token is a signed token used to carry information that allows the backend to authenticate API requests.

The main token concepts are:

**Access token**

The client uses the access token when accessing protected API endpoints. The backend validates it to establish the identity of the authenticated user.

**Refresh token**

A refresh token can be used to obtain a new access token when the existing access token expires, subject to the configured authentication rules.

JWT authentication is suitable for applications with separate frontend and backend components because the client can authenticate API requests without requiring a traditional server-rendered session for every operation.

In the current frontend implementation, the access token is stored in browser `sessionStorage` using the `accessToken` key. Axios retrieves the token and attaches it to outgoing authenticated requests.

This is the implemented development approach, not a guarantee that browser-side token storage is free from security risks.

## 11.4 Role-Based Access Control

MtaaSmart AI uses three main application roles:

| Role | Responsibility |
|---|---|
| `CITIZEN` | Submits complaints, tracks progress and receives updates. |
| `ADMIN` | Reviews complaints, manages assignments and oversees complaint progress. |
| `FIELD_STAFF` | Handles assigned complaints and updates their progress. |

Role-based access control ensures that different users have different responsibilities.

For example, a citizen should not be able to assign complaints to field staff, while a field staff member should not be able to update complaints assigned to another field staff member.

The backend enforces these rules through permission checks and application business logic.

## 11.5 Application Roles Versus Django Administrative Flags

The project distinguishes application roles from Django's built-in administrative flags.

The application roles are:

- `CITIZEN`
- `ADMIN`
- `FIELD_STAFF`

Django also provides built-in account flags such as:

- `is_staff`
- `is_superuser`

These flags have different purposes.

**`is_staff`**

Controls whether an account can access the Django administration site, subject to the configured permissions.

**`is_superuser`**

Grants broad Django model permissions.

The application's `ADMIN` role is a business-level role used to control MtaaSmart AI operations.

These concepts should not be treated as interchangeable. A user's application role and their Django administration privileges serve different purposes.

## 11.6 Authentication Versus Authorisation

Authentication and authorisation solve different security problems.

**Authentication** answers:

Who is making the request?

**Authorisation** answers:

Is this user allowed to perform the requested operation?

For example, a field staff member may successfully authenticate but still be denied permission to update a complaint assigned to another field staff member.

Similarly, a citizen may be authenticated but cannot access administrator-only operations.

This distinction is important because a valid login does not automatically grant access to every resource or operation.

## 11.7 Notification Ownership Protection

The notification system implements recipient-based access control.

When a user retrieves their notification list, the backend filters records using:

`recipient=self.request.user`

This ensures that users retrieve only notifications addressed to their own accounts.

The mark-as-read endpoint applies an additional ownership check:

`get_object_or_404(Notification, pk=pk, recipient=request.user)`

The notification ID alone is not sufficient to access a record.

The authenticated user must also be its recipient.

If a notification belongs to another user, the endpoint returns HTTP 404.

This prevents users from modifying notifications belonging to other accounts.

## 11.8 Serializer-Level Protection

The `NotificationSerializer` defines certain fields as read-only.

These include:

- `id`
- `recipient`
- `created_at`

Making the recipient read-only is particularly important.

It prevents an API client from attempting to change notification ownership through the serializer.

The backend remains responsible for determining who owns each notification.

## 11.9 Assignment Ownership Protection

The assignment workflow also enforces ownership rules.

Field staff members can change complaint status only when they have an active assignment associated with that complaint.

The permitted field staff transitions include:

- `ASSIGNED` to `IN_PROGRESS`.
- `IN_PROGRESS` to `RESOLVED`.

The backend checks the relationship between the authenticated user and the active assignment before processing the status update.

This prevents a field staff member from updating another person's assignment simply by knowing the complaint ID.

It also ensures that complaint progress is managed by the staff member responsible for the assigned work.

## 11.10 Administrator Authorisation

Assignment creation is restricted to users with the `ADMIN` application role.

The assignment service also checks that the selected field staff member has the `FIELD_STAFF` role.

Additional validation checks ensure that the complaint is eligible for assignment and that the selected department is appropriate.

These controls prevent unauthorised users from distributing complaints and help maintain accountability within the system.

## 11.11 Database-Level Data Integrity

## 11.11 Database-Level Data Integrity

Security also involves protecting the consistency of stored information.

The project uses database transactions in important operations, including assignment creation and complaint status changes.

For assignment creation, the application also uses `select_for_update()` to lock the selected complaint record within an active transaction.

These mechanisms help prevent partially completed database operations and reduce the risk of conflicting modifications to selected records.

Database transactions and row locking complement authentication and authorisation. They protect data integrity but do not replace user permission checks.


## 11.12 Security Testing Performed

The project has verified several security-related behaviours.

| Test | Expected Behaviour | Verified Result |
|---|---|---|
| Retrieve notifications while authenticated | Return the user's notifications | HTTP 200 |
| Retrieve unread notification count while authenticated | Return the user's unread count | HTTP 200 |
| Mark an owned notification as read | Update its read status | HTTP 200 |
| Attempt to mark another user's notification as read | Deny access to the record | HTTP 404 |
| Field staff updates an assigned complaint | Allow permitted status transitions | Implemented and tested |
| Field staff updates an unassigned complaint | Deny the operation through ownership validation | Ownership validation implemented |

The cross-user notification test was particularly important.

An authenticated citizen attempted to mark a field staff member's notification as read. The backend returned HTTP 404 because the notification was not owned by the authenticated citizen.

This demonstrated that the notification API uses record ownership checks rather than relying only on authentication.

## 11.13 Security Considerations for Future Development

As the project grows and moves towards a production environment, additional security measures will be important.

Future work should include:

- Systematically testing role-based API permissions across all protected endpoints.
- Validating uploaded images and restricting file types and sizes.
- Keeping database credentials and secret keys out of source control.
- Reviewing allowed hosts and CORS configuration.
- Using HTTPS in production.
- Reviewing JWT access-token expiry and refresh-token settings.
- Evaluating secure token storage and protection against cross-site scripting (XSS).
- Applying rate limiting to sensitive endpoints.
- Auditing sensitive administrative operations.
- Testing access control across complaint, assignment and user-management endpoints.
- Establishing database backup and recovery procedures.
- Monitoring application activity and security-related errors.

These are recommendations for further development and production hardening. They should not be confused with features already verified as complete.

## 11.14 Implementation Status

The backend has implemented authentication support, application roles, role-based business rules, notification ownership checks, serializer-level restrictions and assignment ownership validation.

The system also distinguishes between implemented security controls and additional production-hardening measures that remain planned for future development.

The frontend uses JWT access tokens for authenticated API communication, while the backend remains responsible for validating requests and enforcing permissions.

Important security behaviours have been tested using different authenticated users.

The implemented controls provide a foundation for protecting user-specific information and ensuring that complaint operations are performed by authorised users.

Further systematic security testing and production hardening remain part of the project's ongoing development.

# 12. Development Challenges, Debugging and Lessons Learned

## 12.1 Introduction

Developing MtaaSmart AI involved more than writing application code. It required understanding how different components interact, identifying technical problems, investigating their causes, testing possible solutions and verifying that the application behaved as expected.

The development process involved working with Django, Django REST Framework, PostgreSQL, Docker, React, authentication, database migrations, application services and API testing.

This section documents important development challenges, the approaches used to address them and the lessons learned throughout implementation.

## 12.2 Selecting and Configuring the Database

One of the early architectural decisions involved selecting PostgreSQL instead of SQLite.

SQLite is useful for lightweight development and simple applications. However, MtaaSmart AI requires several related records, transactional operations and support for multiple users.

PostgreSQL was selected because its relational database capabilities and transaction support were suitable for the application's requirements.

The database was subsequently configured in Docker, introducing an additional setup consideration: understanding the relationship between the host port and the port used inside the container.

The PostgreSQL container used the following configuration:

- Container name: `mtaasmart-db-v2`
- Image: `postgres:18`
- Database: `mtaasmart_db`
- Host port: `5433`
- Container port: `5432`

The Django application connected through `localhost:5433`.

**Lesson learned:** Database selection should consider the application's data structure and operational requirements. When using Docker, understanding port mapping is also essential for successful application-to-database communication.

## 12.3 Understanding the Custom User Model

The project uses a custom user model in the `accounts` application.

The Django setting is:

`AUTH_USER_MODEL = 'accounts.User'`

This was necessary to support application-specific roles such as `CITIZEN`, `ADMIN` and `FIELD_STAFF`.

Using a custom user model provides a central place to manage application-specific user information and role definitions.

It also requires other applications to reference the configured user model correctly when defining relationships.

**Lesson learned:** Custom user models should be planned early in a Django project because many other models and authentication components depend on the configured user model.

## 12.4 Organising Business Logic into Services

As the backend grew, it became important to separate business rules from HTTP request handling.

The project uses reusable service functions such as:

- `submit_complaint()`
- `change_complaint_status()`
- `create_assignment()`
- `create_notification()`

This organisation makes it easier to identify where specific application operations are performed.

For example, notification creation is handled by a shared service rather than repeating database creation logic in the complaint, assignment and notification applications.

**Lesson learned:** Separating business logic from API views improves code organisation, reuse, testability and maintainability.

## 12.5 Managing Complaint Status Transitions

The complaint lifecycle required careful validation.

A complaint should not move randomly between statuses. Each transition must follow the application's business rules and consider the role of the user initiating the change.

The project uses an allowed-transition structure and a dedicated complaint status management service.

During development, particular attention was given to ensuring that field staff members could update only complaints associated with their active assignments.

**Lesson learned:** Business rules should be explicitly defined and enforced in the backend. This reduces invalid operations and makes the application's behaviour easier to test.

## 12.6 Handling Concurrent Database Operations

## 12.6 Handling Concurrent Database Operations

Assignment creation and complaint status changes involve multiple related database operations.

To help protect these operations, the project uses database transactions through `transaction.atomic`.

For assignment creation, the project also uses `select_for_update()` to lock the selected complaint record within an active transaction.

These mechanisms help prevent partially completed database workflows and reduce the risk of conflicting modifications to selected records.

Implementing these operations also required understanding the relationship between database transactions and row-level locking.

**Lesson learned:** Database consistency must be considered whenever one business operation affects multiple related records, especially when concurrent requests may modify the same data.

## 12.7 Managing Notification Type Changes

During notification development, the `COMPLAINT_REJECTED` notification type was added to the model choices.

The model was updated, and Django generated the migration:

`0002_alter_notification_notification_type`

The migration was applied successfully.

The migration history was inspected to confirm that both the initial notification migration and the updated notification type migration had been applied.

**Lesson learned:** Changes to Django models must be reflected in the database schema through migrations where required. Applying and verifying migrations is an important part of maintaining a Django application.

## 12.8 Testing API Requests with the Correct Host Configuration

During API testing, requests made through Django REST Framework's `APIClient` used the `testserver` host.

To support these requests, the project used:

`override_settings(ALLOWED_HOSTS=['testserver'])`

around the relevant tests.

This allowed the test client to use its test host without permanently changing the project's normal host configuration.

**Lesson learned:** Automated tests execute in a specific environment. Understanding the test environment helps distinguish testing configuration problems from actual application defects.

## 12.9 Investigating Notification Ownership

One important security test involved attempting to mark a notification belonging to another user as read.

The citizen was authenticated, but the notification belonged to a field staff member.

The backend returned HTTP 404.

This was the expected result because the view retrieves notifications using both the notification ID and the authenticated user's identity.

The test demonstrated that notification ownership was enforced by the backend.

**Lesson learned:** Testing with different user accounts is necessary to verify that access restrictions work in practice. A successful login should not grant access to another user's records.

## 12.10 Integrating the React Frontend with the Backend

Connecting the React frontend to the Django REST API was another important development activity.

The frontend needed to retrieve backend data, submit requests, authenticate users and display the responses correctly.

Axios was used for HTTP communication, with a configured backend base URL and a request interceptor to attach the JWT access token when available.

During integration, the frontend and backend had to work together across several application workflows, including:

- User authentication.
- Complaint submission and retrieval.
- Complaint status tracking.
- Assignment information.
- Notification retrieval and read-status updates.
- Dashboard statistics.
- Report data and CSV export.

The work also involved ensuring that the frontend displayed the correct information for each application role.

**Lesson learned:** Successful frontend integration requires more than connecting to an API. Request formats, authentication, response structures, permissions and user-interface state must all work together.

## 12.11 Verifying Results Instead of Assuming Success

Throughout development, operations were followed by verification.

Examples included:

- Inspecting database records after service operations.
- Checking complaint statuses after transitions.
- Inspecting assignment records after assignment creation.
- Checking notification recipients and notification types.
- Verifying read status after API updates.
- Comparing unread notification counts before and after marking notifications as read.
- Running Django system checks.
- Running automated backend tests.
- Building the React frontend to check for compilation errors.

One recorded Django system check returned:

`System check identified no issues (0 silenced).`

This indicated that Django did not identify configuration or model-related system-check problems at that point.

**Lesson learned:** A command completing without an obvious error does not always prove that the intended behaviour occurred. Results should be inspected and verified.

## 12.12 Using Django Shell for Backend Investigation

Django's application shell was useful for investigating the backend directly.

It allowed the developer to:

- Retrieve user records.
- Inspect complaint records.
- Check department relationships.
- Examine assignment records.
- Inspect notification records.
- Execute service functions.
- Simulate authenticated API requests.
- Verify database changes.

The shell was particularly useful when investigating backend behaviour before testing the corresponding API functionality.

**Lesson learned:** Understanding how to inspect application data directly is an important backend development and debugging skill.

## 12.13 Overall Development Lessons

The development process provided several important lessons:

1. **Plan the data model carefully:** Relationships between users, complaints, departments, assignments and notifications affect the entire application.
2. **Understand the framework:** Knowing how Django models, views, serializers, services and migrations work makes debugging easier.
3. **Use transactions appropriately:** Multi-step business operations require attention to database consistency.
4. **Enforce permissions in the backend:** Frontend restrictions alone are not sufficient to protect application resources.
5. **Test different user roles:** A successful operation for an administrator does not prove that the same operation is safe for a citizen or field staff member.
6. **Verify database changes:** Inspecting the resulting records helps confirm that operations worked correctly.
7. **Integrate frontend and backend systematically:** API communication, authentication and response handling must work together.
8. **Document technical decisions:** Recording why a technology or implementation approach was selected makes the project easier to maintain and explain.
9. **Treat debugging as investigation:** Understanding the cause of a problem is more valuable than applying a quick fix without verification.

## 12.14 Conclusion

The challenges encountered during development helped build a stronger understanding of full-stack application development and backend engineering.

The project provided practical experience with database design, Docker, Django application architecture, service-layer development, API security, role-based permissions, transactions, migrations, React integration and software testing.

Rather than treating debugging as simply fixing errors, the development process involved investigating why the application behaved in a particular way, implementing appropriate solutions and verifying the results.

These experiences contributed to the development of a more organised, maintainable and functional community complaint management system.


# 13. Frontend Architecture and Implementation

## 13.1 Introduction

MtaaSmart AI uses React to provide an interactive user interface through which citizens, administrators and field staff members access the system.

The frontend communicates with the Django REST Framework backend through HTTP requests. This allows users to submit complaints, monitor progress, manage assignments, receive notifications and access role-specific functionality.

The frontend was developed using React and Vite, with Bootstrap for interface styling and Axios for communication with the backend.

## 13.2 Frontend Technology Stack

The frontend uses the following technologies:

| Technology | Purpose |
|---|---|
| React | Building reusable user interface components |
| Vite | Frontend development server and production build tooling |
| JavaScript | Application logic and interactions |
| Bootstrap | Responsive layouts and interface styling |
| Axios | HTTP communication with the backend |
| Recharts | Displaying report charts and data visualisations |
| html2canvas | Capturing rendered HTML content for image-based output |

These technologies support the development of a responsive interface and integration with the backend services.

## 13.3 Frontend Architecture

The frontend is organised around role-specific application interfaces and reusable components.

The main user interfaces are:

1. Citizen Portal.
2. Administrator Dashboard.
3. Field Staff Portal.

Each interface presents functionality according to the authenticated user's application role.

The React application communicates with the backend instead of directly accessing the PostgreSQL database. Database operations are handled by Django through its models, serializers, views and service functions.

## 13.4 API Communication Using Axios

Axios is used to send HTTP requests from the React frontend to the Django REST API.

The configured local backend base URL is:

`http://127.0.0.1:8000`

A shared Axios configuration helps centralise API communication.

The request interceptor retrieves the JWT access token from browser `sessionStorage`, using the key `accessToken`.

When a token is available, it is attached to outgoing requests through the HTTP Authorization header using the Bearer token format. The backend subsequently validates the token and determines whether the authenticated user is permitted to access the requested resource.

## 13.5 Citizen Portal

The Citizen Portal allows registered citizens to report community problems and monitor the progress of their complaints.

Its main functionality includes:

**A. Citizen Dashboard**

The dashboard provides an overview of the citizen's submitted complaints, including summary statistics and recent complaint activity.

**B. Complaint Submission**

Citizens can submit complaints by providing relevant information such as:

- Complaint title.
- Description.
- Category.
- Location.
- Supporting image, where available.

The frontend also includes image upload size validation and duplicate complaint warnings.

**C. Complaint Tracking**

Citizens can view their submitted complaints and monitor their statuses.

The complaint details interface provides information about the reported problem, its current status, department information and available status history.

**D. AI Analysis Information**

Where AI analysis results are available, the interface displays the suggested text category, image analysis results and relevant analysis notes.

These results are intended to support complaint assessment and do not replace administrative review.

**E. Notifications**

Citizens can access their notifications, view unread notification counts and mark notifications as read.

The portal therefore supports communication between the system and citizens throughout the complaint lifecycle.

## 13.6 Administrator Dashboard

The Administrator Dashboard provides management functionality for the overall complaint resolution process.

Its main areas include:

- Dashboard statistics.
- Complaint management.
- Complaint review and status management.
- Assignment management.
- Department management.
- Field staff management.
- User management.
- Notifications.
- Reports and data export.

Administrators can review submitted complaints, assess their information, assign eligible complaints to field staff and monitor progress.

The dashboard also provides access to report visualisations and CSV export functionality.

## 13.7 Field Staff Portal

The Field Staff Portal provides an interface for staff members responsible for handling assigned community complaints.

Its functionality includes:

**A. Field Staff Dashboard**

Displays assignment statistics, including total, active, completed and cancelled assignments.

**B. My Assignments**

Allows field staff to view their assigned work and identify the complaints requiring attention.

**C. Assignment Details**

Provides relevant complaint information, department details, due dates and assignment instructions.

**D. Work Progress Updates**

Field staff can update the status of their assigned complaints and provide progress notes.

The backend validates assignment ownership and permitted status transitions before accepting updates.

**E. Notifications**

Field staff members can view notifications related to their assignments and other relevant complaint events.

## 13.8 Reports and Data Visualisation

The reporting interface provides administrators with a way to examine complaint information through visual summaries.

Recharts is used to display report charts and data visualisations.

The reporting functionality also supports CSV export, allowing report data to be used outside the application.

The frontend uses html2canvas for capturing rendered HTML content where image-based output is required.

The frontend also uses html2canvas to capture rendered HTML content as an image where image-based output is required.

Together, these reporting features help administrators review complaint information, examine patterns in submitted records and export data for further analysis.

## 13.9 Frontend Authentication and Role-Based Interfaces

The frontend integrates with the backend authentication system using JWT access tokens.

After authentication, the application uses the user's application role to present the appropriate interface.

The three application roles are:

- `CITIZEN`
- `ADMIN`
- `FIELD_STAFF`

The frontend provides role-specific navigation and functionality.

However, frontend role-based rendering is not the only security control. The Django backend independently enforces authentication, permissions and ownership restrictions for protected operations.

## 13.10 Frontend and Backend Integration

The frontend and backend work together through the Django REST API.

The general communication process is:

1. A user performs an action in the React interface.
2. React sends an HTTP request using Axios.
3. The request is received by the appropriate Django API endpoint.
4. Django validates authentication, permissions and request data.
5. The backend executes the required application logic.
6. The backend returns a response.
7. React updates the interface using the response data.

This integration allows the different user roles to interact with the same complaint management system through separate interfaces.

## 13.11 Frontend Project Organisation

The frontend is maintained in the project's `frontend` directory.

Important implementation files include:

| File | Responsibility |
|---|---|
| `src/App.jsx` | Main application interface and administrator functionality |
| `src/components/CitizenPortal.jsx` | Citizen-facing portal |
| `src/components/FieldStaffPortal.jsx` | Field staff-facing portal |
| `src/components/ReportsPage.jsx` | Reports and data visualisation |
| `src/index.css` | Global styling |
| `src/App.css` | Application-level styling |

This organisation separates important application interfaces and styling responsibilities into manageable files.

## 13.12 Responsive Design and User Interface

The frontend uses Bootstrap and custom CSS to provide a consistent interface across the different application roles.

The visual design uses:

- A dark navy theme for primary navigation and headings.
- Teal for important actions and highlights.
- Soft slate backgrounds for dashboard areas.
- White cards for displaying information.
- Coloured status badges to distinguish complaint and assignment states.
- Responsive layouts for dashboard statistics and application content.

These design choices help users distinguish important information and navigate the system more easily.

## 13.13 Frontend Implementation Status

The React frontend is integrated with the Django REST Framework backend.

The citizen, administrator and field staff interfaces have been implemented with role-specific functionality.

The implemented functionality includes:

- Citizen dashboards, complaint submission, tracking and notifications.
- Administrator dashboards, complaint management, assignment management, department and field staff management, user management and notifications.
- Field staff dashboards, assignment viewing, work progress updates and notifications.
- AI analysis information displayed where results are available.
- Reports, data visualisation and CSV export.

The application has undergone manual interface verification during development, including testing of role-specific navigation and key application workflows.

Further improvements may include expanded automated frontend testing, accessibility evaluation, performance optimisation and additional responsive design testing.

## 13.14 Conclusion

The React frontend provides the user-facing layer of MtaaSmart AI.

By separating the citizen, administrator and field staff interfaces, the application presents functionality according to each user's responsibilities.

Integration with Django REST Framework allows the frontend to communicate with the backend securely through authenticated API requests.

Together, the frontend and backend provide an integrated platform for reporting, monitoring and managing community problems.

## 14. Project Structure and Development Organisation

### 14.1 Introduction

MtaaSmart AI is organised as a Django-based backend project with separate applications responsible for different areas of functionality.

The project uses a modular structure to make the code easier to understand, maintain, test and extend.

Each Django application has a specific responsibility, while the overall Django project configuration connects the applications.

### 14.2 Main Project Directory

The main project directory is:

`MtaaSmart-AI`

The backend is located inside:

`MtaaSmart-AI/backend`

Technical documentation is maintained separately from the backend source code.

The documentation directory is:

`MtaaSmart-AI/docs`

This separation helps keep application implementation files distinct from project explanations and technical records.

### 14.3 Backend Application Structure

The backend contains the following main Django applications:

| Application | Responsibility |
|---|---|
| accounts | User management and application roles. |
| departments | Department management. |
| complaints | Complaint records and lifecycle management. |
| assignments | Complaint assignment and field staff responsibility. |
| notifications | Notification creation and API functionality. |

Each application contains code related to its own area of responsibility.

This separation avoids placing all application functionality inside one large Django application.

### 14.4 The Accounts Application

The `accounts` application manages the custom user model and application roles.

Its main responsibility is to identify users and distinguish their responsibilities within MtaaSmart AI.

The application supports the three main roles:

- CITIZEN
- ADMIN
- FIELD_STAFF

The custom user model is configured through:

`AUTH_USER_MODEL = 'accounts.User'`

Other applications use the configured user model when creating relationships to users.

### 14.5 The Departments Application

The `departments` application manages the departments responsible for handling community complaints.

The configured departments include:

- Water and Sanitation.
- Drainage.
- Roads.
- Waste Management.
- Health.
- Street Lighting.
- Environment.
- Other / General Services.

Department information is used by the complaint assignment workflow.

### 14.6 The Complaints Application

The `complaints` application manages community complaint records.

It is responsible for the complaint lifecycle and the associated status management process.

Its service layer includes:

- `submit_complaint()`
- `change_complaint_status()`

These services coordinate complaint creation, status validation, history recording and notification generation.

### 14.7 The Assignments Application

The `assignments` application manages the relationship between complaints and field staff members.

Its service layer includes:

`create_assignment()`

The service validates assignment requirements, creates assignment records, updates complaint information and triggers the relevant notification and status-change operations.

### 14.8 The Notifications Application

The `notifications` application manages user notifications.

Its implementation includes:

- Notification database model.
- Notification service.
- Notification serializer.
- Notification API views.
- Notification URL configuration.
- Django administration configuration.
- Database migrations.

The notification service provides the reusable `create_notification()` function.

### 14.9 Documentation Directory

The project documentation is maintained in:

`MtaaSmart-AI/docs`

The main technical documentation file is:

`MtaaSmart_AI_Comprehensive_Technical_Documentation.md`

This document records the project's objectives, technology choices, architecture, implementation, testing, technical decisions and development progress.

Maintaining documentation separately makes it easier to update project explanations without mixing them with application source code.

### 14.10 Separation of Responsibilities

The project follows separation of concerns.

This means that different parts of the application have different responsibilities.

For example:

- Models define how application data is represented.
- Serializers control how model data is represented through APIs.
- Views handle incoming HTTP requests.
- Services contain reusable business logic.
- URL configurations connect API paths to views.
- Migrations manage changes to the database schema.
- Administration classes configure how records are managed through Django Admin.

This structure improves readability and makes individual components easier to investigate when debugging.

### 14.11 Benefits of the Project Structure

The modular structure provides several advantages:

1. **Maintainability:** Changes can be made within the relevant application.
2. **Reusability:** Shared services can be called by different parts of the backend.
3. **Testability:** Individual components can be tested separately.
4. **Scalability:** Additional functionality can be introduced through new applications or services.
5. **Readability:** Developers can identify where particular functionality belongs.
6. **Collaboration:** A clear structure makes it easier for multiple developers to understand the codebase.

### 14.12 Implementation Status

The five main Django applications have been established as part of the backend architecture.

The complaint, assignment and notification workflows have been implemented and tested through the application shell and API client.

The frontend and additional AI functionality are separate development areas that will extend the existing backend.


# 14. AI Implementation and Integration

## 14.1 Introduction

MtaaSmart AI incorporates Artificial Intelligence (AI) to support the assessment and management of community complaints.

The AI functionality helps analyse submitted complaint descriptions and images, identify possible complaint categories, detect potentially similar reports and support department recommendations.

The purpose of these features is to assist complaint processing and provide additional information for administrative decision-making.

AI results are recommendations rather than final decisions. Administrators remain responsible for reviewing complaints and making appropriate decisions.

## 14.2 AI Features Implemented

The project incorporates the following AI-related capabilities:

1. Text-based complaint classification.
2. Image-based complaint recognition.
3. Duplicate complaint detection.
4. AI-supported department recommendations.

These features are integrated into the complaint management workflow.

## 14.3 Text-Based Complaint Classification

Text classification analyses the description provided when a citizen submits a complaint.

The system uses Natural Language Processing (NLP) and a machine-learning classification approach to identify the category that best matches the submitted description.

The supported complaint categories include:

- WATER
- DRAINAGE
- ROADS
- WASTE
- HEALTH
- LIGHTING
- ENVIRONMENT
- OTHER

For example, a complaint describing a burst water pipe may receive WATER as its suggested category.

The classification result includes a score that indicates the model's output for the selected category.

This information can assist administrators when reviewing complaints.

## 14.4 Image-Based Complaint Recognition

MtaaSmart AI also analyses uploaded complaint images.

The project uses the CLIP model:

`openai/clip-vit-base-patch32`

CLIP supports comparisons between images and text descriptions. In this project, it is used to compare an uploaded complaint image against descriptions representing the supported complaint categories.

The image recognition process includes:

1. Loading the submitted image.
2. Converting the image into an appropriate format.
3. Preparing the image and category descriptions for the model.
4. Running image-text similarity analysis.
5. Applying softmax to the model's image-text scores.
6. Extracting the highest-scoring categories.
7. Calculating the difference between the highest and second-highest scores.
8. Returning the suggested category and analysis information.

The system also evaluates the difference between the leading category scores to identify potentially uncertain predictions.

**Important limitation:** The displayed CLIP scores are relative similarity scores across the supplied category descriptions. They should not be interpreted as calibrated probabilities or guaranteed classification accuracy.

## 14.5 AI Uncertainty and Category Disagreement

Text classification and image recognition analyse different forms of information.

As a result, their suggested categories may sometimes disagree.

For example, a complaint description may suggest DRAINAGE while the uploaded image produces WASTE as its leading category.

The system presents the available analysis information so that the discrepancy can be considered during complaint review.

The image recognition process also calculates a score margin between the highest and second-highest category scores.

A small margin can indicate that the model has difficulty distinguishing between the leading categories.

These results are intended to highlight cases that may require additional human attention.

## 14.6 Duplicate Complaint Detection

The project includes a duplicate complaint detection feature intended to identify potentially repeated reports.

The implementation uses TF-IDF-based text similarity together with location and time-based conditions.

The configured comparison criteria include:

- A text similarity threshold of 0.55.
- A geographic distance threshold of 0.5 kilometres.
- A time window of 180 days.

The system uses these criteria to identify complaints that may describe the same or a closely related community problem.

For example, two complaints describing a blocked drainage channel in the same nearby area may be identified as potentially related.

Duplicate detection provides a warning to support review. Similarity does not automatically prove that two complaints refer to the same incident.

## 14.7 AI-Supported Department Recommendations

The complaint management workflow uses category and department information to support department recommendations.

The suggested department is determined using the complaint's category and the configured category-to-department mapping.

For example:

| Complaint Category | Suggested Department |
|---|---|
| WATER | Water and Sanitation |
| DRAINAGE | Drainage |
| ROADS | Roads |
| WASTE | Waste Management |
| HEALTH | Health |
| LIGHTING | Street Lighting |
| ENVIRONMENT | Environment |
| OTHER | Other / General Services |

This helps administrators identify the department that should handle a complaint during the review and assignment process.

The recommendation supports administrative decisions and does not replace the assignment validation rules.

## 14.8 Integration with Complaint Processing

AI analysis is integrated into the complaint submission and assessment workflow.

The general process is:

1. A citizen submits a complaint with a description and, where available, an image.
2. The backend processes the submitted information.
3. Text classification analyses the complaint description.
4. Image recognition analyses the uploaded image when available.
5. Duplicate detection evaluates potentially related complaints.
6. The system stores available AI analysis results and related information.
7. The frontend displays relevant analysis information.
8. Administrators can review the complaint and make the appropriate decision.

AI analysis is intended to support complaint assessment rather than prevent a complaint from being submitted when an analysis operation fails.

## 14.9 Displaying AI Results in the Application

The frontend displays available AI analysis information in the complaint interfaces.

The information includes:

- Suggested text category.
- Text analysis score.
- Suggested image category.
- Relative image similarity score.
- Image analysis notes.
- Warnings where text and image classifications disagree.
- Suggested department information where available.

These details help administrators and other authorised users understand the analysis performed on a complaint.

The displayed results should be interpreted alongside the original complaint description, image and location.

## 14.10 AI Testing and Verification

The AI features have been tested using sample complaint descriptions and uploaded images.

Testing has included examples involving:

- Water leakage.
- Blocked drainage.
- Street lighting.
- Roads and potholes.
- Waste-related complaints.
- Environmental complaints.

The testing process compares the submitted information with the categories suggested by the AI components.

It also examines cases where the text and image results agree or disagree.

Further evaluation using a larger labelled dataset would provide stronger evidence of classification accuracy and help improve the category descriptions and uncertainty thresholds.

## 14.11 Limitations of the AI Implementation

Although the AI features provide useful support, they have limitations.

1. **Training and evaluation data:** Classification performance depends on the quality and representativeness of the available data.
2. **Image quality:** Poor lighting, unclear images and irrelevant photographs may affect image recognition.
3. **Relative similarity scores:** CLIP scores are not calibrated probabilities and should not be interpreted as guaranteed confidence levels.
4. **Category overlap:** Some community problems may visually resemble more than one category.
5. **Duplicate detection:** Similar descriptions and nearby locations do not necessarily indicate the same incident.
6. **Department recommendations:** Category-to-department mapping may require administrative correction in unusual cases.
7. **Human review:** AI results may be incorrect and should not independently determine complaint approval, rejection or resolution.

## 14.12 Future AI Improvements


The five main Django applications have been established as part of the backend architecture.

The complaint, assignment and notification workflows have been implemented and tested through the application shell and API client.

The frontend and AI functionality have also been implemented and integrated with the backend.

The modular project structure supports the separation of application responsibilities and provides a foundation for future improvements and additional functionality.
## 14.13 Conclusion

AI provides an additional layer of support within MtaaSmart AI.

Text classification, image recognition, duplicate complaint detection and department recommendations help organise submitted reports and provide useful information during complaint assessment.

The integration of these capabilities with the Django backend and React frontend demonstrates how AI can support a practical community problem reporting system.

However, the system maintains human oversight because AI outputs can be uncertain or incorrect. Administrators remain responsible for reviewing complaints and making final management decisions.


# 15. Testing Strategy, Verification and Results

## 15.1 Introduction

Testing is an important part of MtaaSmart AI development.

The purpose of testing is to confirm that individual components work correctly, that different modules communicate as expected, and that users cannot perform operations outside their permissions.

Testing has been carried out throughout development rather than being postponed until the end.

The project has used Django's automated testing framework, Django REST Framework's `APIClient`, the Django application shell, database inspection and Django system checks to verify functionality.

Manual frontend testing has also been performed to verify the interaction between the React application and the Django REST API.

## 15.2 Testing Environment

The backend development and testing environment includes:

| Component | Technology |
|---|---|
| Operating system | Windows |
| Development environment | Visual Studio Code |
| Python | 3.12.2 |
| Django | 5.2.19 |
| Django REST Framework | 3.18.3 |
| Database | PostgreSQL 18 |
| Database environment | Docker |
| API testing | Django REST Framework APIClient |
| Automated testing | Django testing framework |
| Backend investigation | Django application shell |
| Frontend | React and Vite |

Testing was performed using the development application configuration.

## 15.3 Testing Methods

The project has used several complementary testing approaches.

**A. Automated Backend Testing**

Django's testing framework was used to execute automated tests covering application functionality, business rules, permissions and service behaviour.

These tests help identify regressions when application code changes.

**B. API Testing**

Django REST Framework's `APIClient` was used to simulate authenticated HTTP requests.

This made it possible to test API operations using different application users and verify the returned HTTP status codes.

**C. Django Application Shell**

The Django shell was used to inspect application records and investigate backend behaviour.

Examples included retrieving users, checking complaint statuses, inspecting assignments and verifying notification records.

**D. Database Verification**

After important operations, database records were inspected to confirm that the expected changes had been saved.

**E. Django System Checks**

The command:

`python manage.py check`

was used to identify Django configuration and application system-check issues.

**F. Manual Frontend Verification**

The React application was tested through its user interfaces to verify complaint submission, complaint tracking, assignment information, notifications and role-specific dashboard behaviour.

## 15.4 User and Role Verification

The project uses three application roles:

- `CITIZEN`
- `ADMIN`
- `FIELD_STAFF`

Test accounts were created for the different roles:

| Username | Application Role |
|---|---|
| Mary | ADMIN |
| test_citizen | CITIZEN |
| test_field_staff | FIELD_STAFF |
| test_field_staff_2 | FIELD_STAFF |

These accounts were used to test operations under different user identities.

Testing with different roles is important because an operation permitted for an administrator may be restricted for a citizen or field staff member.

## 15.5 Complaint Lifecycle Testing

Complaint lifecycle testing verified the progression of complaints through their permitted statuses.

The tests covered:

- Initial complaint submission.
- Moving a complaint into review.
- Assignment.
- Starting work.
- Resolution.
- Closure.
- Rejection.
- Reopening.

The tests also checked that status changes triggered the appropriate notifications.

The lifecycle tests demonstrated that complaint status management and notification generation work together.

## 15.6 Assignment Testing

Assignment testing focused on the conditions required before an assignment can be created.

The implementation includes validation of:

- Administrator permissions.
- Field staff roles.
- Complaint status.
- Active department status.
- Category-to-department matching.

The testing process also verified the relationship between assignment creation and complaint status updates.

Assignment completion was verified when complaint ID 5 reached the `CLOSED` status. Its associated assignment was recorded as `COMPLETED`.

## 15.7 Notification Lifecycle Testing

Notification testing was one of the detailed verification exercises completed.

The test complaint was:

| Property | Value |
|---|---|
| Complaint ID | 5 |
| Title | Broken public water tap |
| Category | OTHER |
| Location | Test Community, Nairobi |
| Citizen | test_citizen |

The complaint generated ten notifications during its tested lifecycle.

| Notification Event | Recipient |
|---|---|
| COMPLAINT_SUBMITTED | Citizen |
| COMPLAINT_REVIEWED | Citizen |
| COMPLAINT_REJECTED | Citizen |
| COMPLAINT_REOPENED | Citizen |
| COMPLAINT_REVIEWED | Citizen |
| COMPLAINT_ASSIGNED | Field staff |
| COMPLAINT_ASSIGNED | Citizen |
| WORK_STARTED | Citizen |
| COMPLAINT_RESOLVED | Citizen |
| COMPLAINT_CLOSED | Citizen |

The resulting notification distribution was:

- Nine notifications for the citizen.
- One notification for the assigned field staff member.
- Ten notifications in total for complaint ID 5.

A separate targeted test also verified that the administrator receives a `WORK_STARTED` notification when field staff begin working on an assigned complaint. This administrator notification was verified independently of the ten-notification distribution described above.

This was a specific test scenario, not a count of all notifications currently stored in the development database.

The test confirmed that notification creation was integrated with the complaint lifecycle and assignment workflow.

## 15.8 Notification API Testing

The notification API was tested using authenticated requests.

The following results were verified:

| Test | Expected Result | Actual Result |
|---|---|---|
| Retrieve citizen notifications | Successful response | HTTP 200 |
| Retrieve unread notification count | Successful response | HTTP 200 |
| Mark owned notification as read | Read status becomes True | HTTP 200 |
| Attempt to mark another user's notification as read | Access denied | HTTP 404 |

During the test, the citizen's notification list returned 11 records. This included the ten notifications generated for complaint ID 5 and another notification.

The initial unread count was 10.

After one notification was marked as read, the unread count decreased to 9.

This confirmed that the unread count reflected the read status of the user's notifications.

## 15.9 Cross-User Access Testing

A separate security test checked whether a citizen could mark a notification belonging to a field staff member as read.

The test authenticated as the citizen and attempted to access the field staff member's notification.

The endpoint returned:

`404 Not Found`

The notification remained protected by its recipient ownership restriction.

This test was important because it verified that users could not modify notification records simply by supplying another notification's ID.

## 15.10 Database and Migration Verification

Database verification was performed after important backend operations.

The project checked:

- Complaint records.
- Complaint statuses.
- Department relationships.
- Assignment records.
- Notification records.
- Notification recipients.
- Notification read status.
- Assignment completion status.

The notification migration history was also inspected.

Both migrations were confirmed as applied:

- `0001_initial`
- `0002_alter_notification_notification_type`

## 15.11 Django System Check

The project repeatedly executed:

`python manage.py check`

The latest recorded result was:

`System check identified no issues (0 silenced).`

This indicates that Django did not report any system-check problems in the configuration and applications at that point.

A successful system check is useful, but it does not replace functional, security or integration testing.

## 15.12 Automated Backend Test Results

The latest recorded full backend test run in the development history completed with:

- **130 tests executed**
- **130 tests passed**
- **No test failures reported**

The recorded execution time was approximately 199 seconds.

These results represent the test run completed at that stage of development. The full suite should be executed again against the latest code before the final documentation is submitted.

The following commands can be used to perform the final verification:

From the backend directory:

`python manage.py test`

To check the Django application configuration:

`python manage.py check`

## 15.13 Testing Summary

The following table summarises the verified implementation and testing progress.

| Component | Verification |
|---|---|
| PostgreSQL connection | Successful |
| Django application system checks | No issues reported in the latest recorded check |
| Custom user model and application roles | Implemented and used |
| Department records | Configured |
| Complaint lifecycle services | Implemented and tested |
| Complaint status transitions | Implemented and tested |
| Assignment creation workflow | Implemented and tested |
| Assignment ownership validation | Implemented and tested |
| Assignment completion on closure | Verified |
| Notification generation | Verified across complaint lifecycle |
| Notification listing API | HTTP 200 verified |
| Unread notification count API | HTTP 200 verified |
| Mark-as-read API | HTTP 200 verified |
| Cross-user notification protection | HTTP 404 verified |
| Notification migrations | Applied successfully |
| React frontend integration | Implemented and manually verified |
| AI text and image analysis | Implemented and tested |
| Duplicate complaint detection | Implemented |

## 15.14 Further Testing and Verification

Although substantial testing has been completed, additional verification would strengthen the project before production deployment.

Further work includes:

- Running the complete backend test suite against the final code.
- Expanding automated frontend-to-backend integration tests.
- Systematic positive and negative permission tests for every role.
- Additional tests for invalid complaint transitions.
- Additional assignment validation tests.
- API validation tests for missing or invalid input.
- File upload validation and security testing.
- Broader evaluation of AI classification results using labelled test images.
- Evaluation of duplicate detection using different complaint descriptions and locations.
- Performance and concurrency testing.
- Production deployment and security testing.

These items represent further testing and improvement work. They should not be interpreted as evidence that the corresponding features have not been implemented.

## 15.15 Conclusion

Testing has played an important role in developing MtaaSmart AI.

The use of Django's automated testing framework, application shell, APIClient, database inspection and system checks has helped verify important backend operations.

The notification lifecycle and cross-user access tests provided particularly useful evidence that different backend components work together and enforce ownership restrictions.

Manual frontend verification has also helped confirm that the React application communicates with the backend and presents role-specific functionality.

The next stage is to rerun the complete test suite against the latest code, expand automated integration coverage and evaluate the system's performance and security before production deployment.


# 16. Project Structure and Development Organisation

## 16.1 Introduction

MtaaSmart AI is organised as a full-stack application with a Django REST Framework backend and a React frontend.

The project uses a modular structure to make the code easier to understand, maintain, test and extend.

The backend is divided into Django applications responsible for different areas of functionality, while the frontend contains separate components for the citizen, administrator and field staff interfaces.

Technical documentation is maintained separately from the application source code.

## 16.2 Main Project Directory

The main project directory is:

`MtaaSmart-AI`

The project contains three important areas:

| Directory | Responsibility |
|---|---|
| `backend` | Django backend, API and application logic. |
| `frontend` | React application and user interfaces. |
| `docs` | Technical documentation and project records. |

This organisation keeps backend implementation, frontend development and documentation separate.

## 16.3 Backend Application Structure

The backend contains five main Django applications:

| Application | Responsibility |
|---|---|
| accounts | User management, custom user model and application roles. |
| departments | Department management. |
| complaints | Complaint records, lifecycle management and AI-related complaint processing. |
| assignments | Complaint assignment and field staff responsibilities. |
| notifications | Notification creation, storage and API functionality. |

Each application contains code related to its own area of responsibility.

This separation avoids placing all application functionality inside one large Django application.

## 16.4 The Accounts Application

The `accounts` application manages the custom user model and application roles.

Its main responsibility is to identify users and distinguish their responsibilities within MtaaSmart AI.

The application supports three main roles:

- `CITIZEN`
- `ADMIN`
- `FIELD_STAFF`

The custom user model is configured through:

`AUTH_USER_MODEL = 'accounts.User'`

Other applications use the configured user model when defining relationships to users.

## 16.5 The Departments Application

The `departments` application manages the departments responsible for handling community complaints.

The configured departments cover the following service areas:

- Water and Sanitation.
- Drainage.
- Roads.
- Waste Management.
- Health.
- Street Lighting.
- Environment.
- Other / General Services.

Department information is used by the complaint review and assignment workflows.

## 16.6 The Complaints Application

The `complaints` application manages community complaint records.

It is responsible for complaint submission, complaint lifecycle management, status transitions and associated processing.

Its service layer includes:

- `submit_complaint()`
- `change_complaint_status()`

The application also contains AI-related functionality for text classification, image recognition and duplicate complaint detection.

These capabilities support complaint assessment and help administrators review submitted reports.

## 16.7 The Assignments Application

The `assignments` application manages the relationship between complaints and field staff members.

Its service layer includes:

`create_assignment()`

The service validates assignment requirements, creates assignment records, updates complaint information and triggers the relevant notification and status-change operations.

The application also supports assignment ownership and progress management.

## 16.8 The Notifications Application

The `notifications` application manages notifications sent to users.

Its implementation includes:

- Notification database model.
- Notification service.
- Notification serializer.
- Notification API views.
- Notification URL configuration.
- Django administration configuration.
- Database migrations.

The notification service provides the reusable `create_notification()` function.

Notifications support communication with citizens, administrators and field staff throughout the complaint lifecycle.

## 16.9 Frontend Project Structure

The frontend is maintained in:

`MtaaSmart-AI/frontend`

It uses React and Vite to provide the application's user interfaces.

Important implementation files include:

| File | Responsibility |
|---|---|
| `src/App.jsx` | Main application interface and administrator functionality. |
| `src/components/CitizenPortal.jsx` | Citizen-facing portal. |
| `src/components/FieldStaffPortal.jsx` | Field staff-facing portal. |
| `src/components/ReportsPage.jsx` | Reports and data visualisation. |
| `src/index.css` | Global styling. |
| `src/App.css` | Application-level styling. |

The frontend communicates with the Django backend through authenticated API requests using Axios.

## 16.10 Documentation Directory

The project documentation is maintained in:

`MtaaSmart-AI/docs`

The main technical documentation file is:

`MtaaSmart_AI_Comprehensive_Technical_Documentation.md`

This document records the project's objectives, technology choices, architecture, implementation, testing, technical decisions and development progress.

Maintaining documentation separately makes it easier to update project explanations without mixing them with application source code.

## 16.11 Separation of Responsibilities

The project follows the principle of separation of concerns.

Different parts of the application have different responsibilities.

Within the Django backend:

- Models define how application data is represented.
- Serializers control how model data is represented through APIs.
- Views handle incoming HTTP requests.
- Services contain reusable business logic.
- URL configurations connect API paths to views.
- Migrations manage changes to the database schema.
- Administration classes configure how records are managed through Django Admin.

Within the React frontend:

- Application components organise the user interfaces.
- Axios handles communication with the backend.
- Styling files control the application's appearance.
- Role-specific portals present functionality according to user responsibilities.

This structure improves readability and makes individual components easier to investigate when debugging.

## 16.12 Benefits of the Project Structure

The modular structure provides several advantages:

1. **Maintainability:** Changes can be made within the relevant application or component.
2. **Reusability:** Shared services and frontend components can support different parts of the system.
3. **Testability:** Individual components and backend operations can be tested separately.
4. **Scalability:** Additional functionality can be introduced through new applications, services or frontend components.
5. **Readability:** Developers can identify where particular functionality belongs.
6. **Collaboration:** A clear structure makes it easier for multiple developers to understand the codebase.
7. **Separation of concerns:** Backend business logic, frontend presentation and documentation remain organised independently.

## 16.13 Implementation Status

The five main Django applications have been established as part of the backend architecture.

The React frontend has been implemented and integrated with the backend.

The complaint, assignment and notification workflows have been implemented and tested through automated tests, API requests and manual verification.

AI-related functionality, including text classification, image recognition and duplicate complaint detection, is also implemented within the project.

The project therefore has an established full-stack structure that supports its current functionality and provides a foundation for future improvements.


# 17. Conclusion and Future Development

## 17.1 Project Conclusion

MtaaSmart AI was developed to address challenges associated with reporting, tracking and resolving community problems.

The project provides a centralised platform through which citizens can report local issues while administrators and field staff manage the process of reviewing, assigning and resolving complaints.

The backend was developed using Django and Django REST Framework, with PostgreSQL providing relational database storage. A custom user model was introduced to support three main application roles: `CITIZEN`, `ADMIN` and `FIELD_STAFF`.

The backend was organised into separate Django applications responsible for accounts, departments, complaints, assignments and notifications.

The React frontend provides dedicated interfaces for citizens, administrators and field staff. These interfaces allow users to access functionality according to their responsibilities.

One of the most important implementation areas was the complaint lifecycle. Instead of allowing unrestricted status changes, the system uses defined transitions and role-based authorisation rules.

The assignment workflow also incorporates validation to ensure that complaints are assigned to appropriate departments and authorised field staff.

The notification system communicates important complaint updates to citizens, administrators and assigned field staff. Its API endpoints also enforce notification ownership, preventing users from accessing other users' private notifications.

The project also incorporates AI-supported complaint assessment through text classification, image recognition and duplicate complaint detection. In addition, category-based department recommendations help administrators identify the appropriate department for handling submitted complaints.

Testing these features provided practical experience in database relationships, Django models, serializers, API views, authentication, permissions, database transactions, migrations, frontend integration and debugging.

## 17.2 Technical Knowledge and Skills Gained

The development of MtaaSmart AI provided practical experience in:

- Python programming and Django development.
- Django REST Framework and API design.
- React and JavaScript frontend development.
- PostgreSQL database management.
- Docker-based database configuration.
- Custom user models and role-based access control.
- Database relationships and migrations.
- Service-layer architecture and reusable business logic.
- Database transactions and concurrency control.
- JWT authentication and API security.
- AI-based text classification and image recognition.
- Duplicate complaint detection.
- API testing and debugging.
- Frontend and backend integration.
- Technical documentation and software development organisation.

The project also reinforced the importance of understanding why particular technical decisions are made rather than simply following commands or copying code.

## 17.3 Implemented System Capabilities

MtaaSmart AI has progressed beyond its initial backend implementation.

The current application includes:

1. **Citizen complaint reporting:** Citizens can submit community complaints with descriptions, categories, locations and supporting images.
2. **Complaint tracking:** Citizens can monitor complaint statuses and view relevant complaint information and status history.
3. **Administrator management:** Administrators can review complaints, manage departments, assign work and oversee the complaint resolution process.
4. **Field staff management:** Field staff can view assigned tasks, access complaint details and submit progress updates.
5. **Notification management:** Citizens, administrators and field staff can access notifications relevant to their roles.
6. **AI complaint classification:** Analyses complaint descriptions and suggests relevant categories.
7. **Image recognition:** Uses the CLIP model to analyse uploaded complaint images and suggest relevant categories.
8. **Duplicate complaint detection:** Identifies potentially similar complaints using text similarity and geographical proximity.
9. **Department recommendations:** Supports the process of directing complaints to appropriate departments.
10. **Reports and data export:** Provides administrative report visualisations and CSV export functionality.

These capabilities form the foundation of the current application.

## 17.4 Future Development

Although the main application functionality has been implemented, further improvements are necessary before the system can be considered ready for large-scale production use.

Future development will focus on:

1. **AI chatbot:** Introduce a conversational assistant to help citizens report problems, understand the reporting process and obtain complaint progress information.
2. **Predictive analytics:** Analyse historical complaint data to identify recurring community problems, trends and potential hotspots.
3. **AI model evaluation:** Improve model performance and evaluate text classification and image recognition using larger, labelled and representative datasets.
4. **Production deployment:** Configure secure hosting, production database management, HTTPS, backups and reliable application deployment.
5. **Security improvements:** Conduct further security reviews, strengthen application configuration and validate access controls.
6. **Performance and scalability:** Improve application performance and prepare the platform to support more users and complaint records.
7. **End-to-end testing:** Expand automated testing across citizen, administrator and field staff workflows.
8. **Accessibility improvements:** Evaluate the interfaces and improve accessibility for users with different needs and devices.
9. **Monitoring and maintenance:** Introduce appropriate application monitoring, error tracking and operational maintenance procedures.

These improvements will be implemented progressively as the project continues to develop.

## 17.5 Final Reflection

MtaaSmart AI represents a practical application of software engineering and artificial intelligence to a real-world community challenge.

The development journey involved designing a structured backend, implementing database relationships, developing REST APIs, integrating a React frontend and introducing AI-assisted functionality.

It also involved solving practical challenges related to authentication, role-based permissions, complaint status transitions, assignment validation, database transactions, frontend integration and AI model execution.

Testing played an important role in improving the reliability of the application. The latest full backend test run completed successfully with 130 tests passing and no reported failures, confirming the reliability of the completed project code.

The project provided practical experience in Python, Django, Django REST Framework, React, JavaScript, PostgreSQL, Docker, machine learning, API integration, debugging and technical documentation.

Beyond the technical skills gained, MtaaSmart AI demonstrates how technology can help improve communication between citizens and service providers, strengthen accountability and support more organised responses to community problems.

Although further improvements, broader testing and production deployment remain necessary, the project has developed into an integrated AI-assisted community complaint reporting and management application.

The long-term goal is to make community problem reporting more accessible, improve the monitoring of public service concerns and support more efficient resolution of issues affecting local communities.