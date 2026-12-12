# MtaaSmart AI
## Comprehensive Technical Documentation and Development Log

**Project:** MtaaSmart AI – AI-Powered Community Problem Reporting, Monitoring and Resolution System

**Documentation period:** 29 November – 7 December 2026

**Documentation status:** Ongoing

**Developer:** Mary Awino Ondhidha

---

# Table of Contents

1. [Project Overview](#1-project-overview)
2. [Development Environment and Initial Project Setup](#2-development-environment-and-initial-project-setup)
3. [Backend Architecture and Django Application Structure](#3-backend-architecture-and-django-application-structure)
4. [User Management, Custom User Model and RBAC](#4-user-management-custom-user-model-and-rbac)
5. [Department Management and Complaint Categorisation](#5-department-management-and-complaint-categorisation)
6. [Complaint Management and Lifecycle](#6-complaint-management-and-lifecycle)
7. [Assignment Management](#7-assignment-management)
8. [Notification System](#8-notification-system)
9. [API Architecture and Backend Communication](#9-api-architecture-and-backend-communication)
10. [Database Architecture and Data Management](#10-database-architecture-and-data-management)
11. [Security, Authentication and Authorisation](#11-security-authentication-and-authorisation)
12. [Development Challenges, Debugging and Lessons Learned](#12-development-challenges-debugging-and-lessons-learned)
13. [Testing Strategy, Verification and Results](#13-testing-strategy-verification-and-results)
14. [Project Structure and Development Organisation](#14-project-structure-and-development-organisation)
15. [Development Evidence and Screenshot Organisation](#15-development-evidence-and-screenshot-organisation)
16. [Overall Project Status and Remaining Work](#16-overall-project-status-and-remaining-work)
17. [Conclusion and Future Development](#17-conclusion-and-future-development)


# 1. PROJECT OVERVIEW

## 1.1 Introduction

MtaaSmart AI is an AI-powered community problem reporting, monitoring and resolution system designed to improve how communities report public problems and how responsible authorities manage and resolve them.

The system provides a central platform through which citizens can report problems affecting their communities, administrators can review and assign complaints, and field staff can investigate and resolve reported issues.

The platform is designed to improve accountability, transparency, communication and efficiency in community problem management.

Unlike a basic complaint submission form, MtaaSmart AI follows the entire complaint lifecycle, from initial submission through review, assignment, fieldwork, resolution and closure.

## 1.2 Problem Statement

Communities experience public service challenges such as:

- Water supply problems and leaking public taps.
- Blocked drainage systems.
- Damaged roads and infrastructure.
- Poor waste management.
- Broken public streetlights.
- Environmental and sanitation concerns.
- Other public service delivery issues.

When reporting and tracking these problems is inefficient, citizens may struggle to know whether their complaints have been received, reviewed, assigned or resolved.

Responsible departments may also experience difficulties organising complaints, tracking their progress and maintaining accountability.

MtaaSmart AI aims to address these challenges through a structured digital reporting and complaint management platform.

## 1.3 Project Objectives

The main objectives are to:

1. Allow citizens to submit community complaints digitally.
2. Categorise complaints according to the type of problem.
3. Allow administrators to review and manage submitted complaints.
4. Organise complaints according to responsible departments.
5. Assign complaints to authorised field staff.
6. Track complaint progress through defined workflow stages.
7. Maintain a history of complaint status changes.
8. Notify relevant users when important complaint events occur.
9. Protect user information through authentication and role-based permissions.
10. Introduce AI capabilities to improve complaint classification, reporting, analysis and community problem monitoring.

## 1.4 Main User Roles

The system uses three principal user roles:

| Role | Responsibility |
|---|---|
| CITIZEN | Submits complaints and receives updates about their complaints |
| ADMIN | Reviews complaints, manages assignments and oversees complaint progress |
| FIELD_STAFF | Handles assigned complaints and updates their progress |

Each role has different responsibilities and permissions. These restrictions help ensure that users can only perform actions appropriate to their roles.

## 1.5 Planned AI Capabilities

The project was designed to incorporate the following AI features:

1. **Image recognition:** Analyse uploaded complaint images to help identify the reported problem.
2. **Complaint classification:** Automatically suggest complaint categories based on submitted information.
3. **AI chatbot:** Help citizens understand the reporting process and obtain information.
4. **Duplicate complaint detection:** Identify potentially repeated reports about the same problem.
5. **AI-generated reports:** Summarise complaint trends and resolution performance.
6. **Predictive hotspot analysis:** Identify areas that may experience recurring community problems.

These are planned AI capabilities. Their implementation and testing will be documented separately as development progresses.

## 1.6 Technology Stack

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| Python 3.12.2 | Backend programming language |
| Django 5.2.19 | Backend web framework |
| Django REST Framework | REST API development |
| PostgreSQL 18 | Relational database |
| Docker | Database containerisation and environment management |
| Django Simple JWT | Token-based authentication |
| React | Planned frontend application |
| HTML | Web page structure |
| CSS | Styling |
| Bootstrap | Responsive user interface components |
| JavaScript | Frontend interactions |
| Pillow | Image processing support |
| psycopg | Python PostgreSQL database adapter |

## 1.7 Overall System Architecture

The intended architecture separates the frontend, backend and database.

- **Frontend:** React, HTML, CSS, Bootstrap and JavaScript provide the user interface.
- **Backend:** Django and Django REST Framework implement business logic, authentication, permissions and APIs.
- **Database:** PostgreSQL stores user accounts, departments, complaints, assignments, status history and notifications.
- **AI layer:** Planned AI services will support image recognition, classification, chatbot functionality, duplicate detection, reporting and predictive analysis.

The backend communicates with PostgreSQL to persist and retrieve application data. The frontend communicates with the backend through REST API endpoints.

## 1.8 Development Approach

The project is being developed incrementally.

Each major feature follows this process:

1. Understand the problem and the feature requirements.
2. Design the required models, relationships and business rules.
3. Implement the feature.
4. Run database migrations where necessary.
5. Test the implementation.
6. Resolve errors and verify the expected behaviour.
7. Document the implementation and lessons learned.

This approach helps ensure that each component is understood and tested before additional functionality is introduced.

---

**End of Section 1 – Project Overview**


# 2. DEVELOPMENT ENVIRONMENT AND INITIAL PROJECT SETUP

## 2.1 Development Environment

MtaaSmart AI was developed using a Windows-based development environment with the following tools:

| Component | Version / Configuration |
|---|---|
| Operating System | Windows |
| Code Editor | Visual Studio Code |
| Programming Language | Python 3.12.2 |
| Backend Framework | Django 5.2.19 |
| Database | PostgreSQL 18 |
| Database Container | Docker |
| Python Environment | Virtual environment (`.venv`) |
| API Framework | Django REST Framework |
| Terminal | Windows PowerShell |

The development environment was selected to provide a structured workspace for backend development, database management, API implementation and testing.

## 2.2 Project Directory Structure

The main project directory was created as:

```text
MtaaSmart-AI/
```

The backend application was organised separately:

```text
MtaaSmart-AI/
└── backend/
```

This separation allows backend development to remain independent of the frontend application.

The backend directory contains the Django project, application modules, Python dependencies, configuration files and database-related settings.

The comprehensive technical documentation is maintained separately under:

```text
MtaaSmart-AI/
└── docs/
    └── MtaaSmart_AI_Comprehensive_Technical_Documentation.md
```

## 2.3 Python Virtual Environment

A Python virtual environment was used to isolate project dependencies.

The environment is named:

```text
.venv
```

A virtual environment creates an isolated Python environment for a particular project. This prevents dependencies installed for MtaaSmart AI from unnecessarily affecting other Python projects on the computer.

The environment was activated before installing dependencies and running Django commands.

In Windows PowerShell, activation uses:

```powershell
.\.venv\Scripts\Activate.ps1
```

When activated, the terminal displays:

```text
(.venv)
```

This indicates that Python commands are being executed using the project's virtual environment.

### Why use a virtual environment?

Without isolation, different projects may require incompatible versions of the same Python package.

For example, one project may require a particular Django version while another requires a different version.

A virtual environment helps prevent these dependency conflicts.

## 2.4 Python Dependencies

The backend uses Python packages to provide its functionality.

Important dependencies include:

| Package | Purpose |
|---|---|
| Django | Backend web framework |
| djangorestframework | REST API development |
| djangorestframework-simplejwt | JWT authentication |
| psycopg | PostgreSQL database connectivity |
| Pillow | Image processing |
| django-cors-headers | Cross-Origin Resource Sharing support |
| python-dotenv | Environment variable management |

The installed project versions include:

- Django 5.2.19
- Django REST Framework 3.18.3
- Django REST Framework Simple JWT 5.5.1
- psycopg 3.3.9
- Pillow 13.0.0

### Why these dependencies?

Django provides the core backend functionality, including models, database operations, authentication and application routing.

Django REST Framework extends Django to support REST APIs, serializers, permissions and API views.

Simple JWT provides token-based authentication, allowing frontend clients to authenticate API requests.

psycopg allows Python and Django to communicate with PostgreSQL.

Pillow provides image-handling capabilities, which are useful for complaint evidence uploads and future AI image recognition functionality.

django-cors-headers supports controlled communication between a separately hosted frontend and backend.

python-dotenv supports loading configuration values from environment files rather than placing every setting directly in source code.

## 2.5 PostgreSQL Database Selection

PostgreSQL was selected as the primary database for MtaaSmart AI.

The database is responsible for storing structured application information, including:

- User accounts and roles.
- Departments and their details.
- Community complaints.
- Complaint status history.
- Field staff assignments.
- User notifications.

### Why PostgreSQL instead of SQLite?

SQLite is useful for lightweight applications, prototypes and simple local development.

However, MtaaSmart AI requires a relational database capable of supporting interconnected records, transactions, data integrity and concurrent application activity.

PostgreSQL provides:

1. Strong relational database capabilities.
2. Foreign key constraints and referential integrity.
3. Transaction support.
4. Advanced querying capabilities.
5. Better suitability for a growing multi-user application.
6. Support for more advanced data operations as the project develops.

PostgreSQL was therefore selected to provide a stronger foundation for the application's long-term development.

## 2.6 Database Containerisation with Docker

PostgreSQL was deployed in a Docker container instead of being managed only through a local database installation.

The database container was named:

```text
mtaasmart-db-v2
```

The Docker image used was:

```text
postgres:18
```

The database configuration included:

| Setting | Value |
|---|---|
| Container name | mtaasmart-db-v2 |
| Image | postgres:18 |
| Database name | mtaasmart_db |
| Host port | 5433 |
| Container port | 5432 |

### Understanding the port mapping

The PostgreSQL container listens on port `5432` internally.

The host machine accesses it through port `5433`.

The mapping is:

```text
5433:5432
```

The first number represents the host port, while the second represents the container port.

This means Django connects to PostgreSQL through:

```text
localhost:5433
```

Docker forwards the connection to port `5432` inside the PostgreSQL container.

### Why use Docker for PostgreSQL?

Containerisation provides several advantages:

- Database isolation from the host operating system.
- Consistent database versions.
- Easier database startup and management.
- Reduced dependency on manual local database installation.
- Better separation between application and database environments.

It also introduces practical experience with containerised infrastructure, which is useful for future deployment and DevOps work.

## 2.7 Django Database Configuration

Django was configured to communicate with PostgreSQL using the PostgreSQL database backend.

The database connection requires the following information:

| Configuration | Purpose |
|---|---|
| ENGINE | Specifies the database backend |
| NAME | Database name |
| USER | Database username |
| PASSWORD | Database password |
| HOST | Database server address |
| PORT | Database server port |

The database configuration connects the Django application to the PostgreSQL container.

The connection was tested successfully before proceeding with the application's model development.

Sensitive database credentials should be stored in environment variables rather than committed directly to GitHub.

## 2.8 Django Project and Application Structure

Django uses a project-and-app architecture.

A Django project represents the overall application configuration, while individual Django apps organise related functionality.

MtaaSmart AI was divided into functional applications to keep the backend modular and maintainable.

The implemented applications include:

| Django application | Responsibility |
|---|---|
| accounts | Custom user model, user roles and account functionality |
| departments | Department management |
| complaints | Complaint submission, status management and history |
| assignments | Assigning complaints to field staff |
| notifications | Creating, retrieving and managing user notifications |

This modular structure allows each application to manage a specific part of the system while communicating with other applications when necessary.

## 2.9 Database Connectivity Verification

Before implementing the business logic, the PostgreSQL connection was tested.

Successful connectivity confirmed that:

1. The PostgreSQL container was running.
2. The database existed.
3. The database credentials were valid.
4. Django could communicate with PostgreSQL.
5. The application could proceed with database-backed development.

This verification was important because the subsequent Django models and migrations depend on a working database connection.

## 2.10 Development Environment Outcome

The initial setup established the technical foundation required for MtaaSmart AI.

The completed setup provided:

- A dedicated project directory.
- A Python virtual environment.
- Installed Django and supporting dependencies.
- A PostgreSQL 18 database.
- A Docker-managed PostgreSQL container.
- A configured Django-to-PostgreSQL connection.
- A modular Django application structure.

**End of Section 2 – Development Environment and Initial Project Setup**



# 3. BACKEND ARCHITECTURE AND DJANGO APPLICATION STRUCTURE

## 3.1 Introduction

MtaaSmart AI uses Django's modular project-and-app architecture.

Instead of placing all backend functionality into a single application, the system is divided into smaller Django applications. Each application is responsible for a specific area of functionality.

This approach improves:

- Code organisation.
- Maintainability.
- Reusability.
- Separation of responsibilities.
- Testing and debugging.
- Future expansion of the system.

The backend is designed around interconnected applications that communicate through Django models, relationships, services and API endpoints.

## 3.2 Understanding a Django Project and Django Apps

A Django project contains the overall configuration required to run the application.

It includes settings, URL routing and the main application entry points.

A Django app is a self-contained module responsible for a particular feature or group of related features.

For example:

- The accounts app manages users and roles.
- The complaints app manages reported community problems.
- The assignments app manages field staff responsibilities.
- The notifications app manages user alerts.

The project brings these applications together into one functioning backend.

## 3.3 MtaaSmart AI Application Modules

The backend is organised into the following main Django applications.

### 3.3.1 Accounts Application

The `accounts` application manages user accounts and user roles.

Its responsibilities include:

- Defining the custom user model.
- Storing user account information.
- Identifying whether a user is a citizen, administrator or field staff member.
- Supporting authentication and authorisation.
- Providing user information to other applications.

The application uses Django's custom user model approach rather than relying entirely on the default Django user model.

This allows the system to introduce role-specific functionality while retaining Django's authentication foundation.

### 3.3.2 Departments Application

The `departments` application manages the departments responsible for handling different categories of community complaints.

Examples include:

- Water and Sanitation.
- Drainage.
- Roads.
- Waste Management.
- Health.
- Lighting.
- Environment.
- Other / General Services.

Its responsibilities include:

- Defining department records.
- Managing department information.
- Identifying active departments.
- Supporting the relationship between complaint categories and responsible departments.

The department structure helps ensure that complaints are directed to the appropriate service area.

### 3.3.3 Complaints Application

The `complaints` application is one of the central components of MtaaSmart AI.

It manages the complaint lifecycle, including:

- Complaint submission.
- Complaint categories.
- Complaint descriptions and locations.
- Complaint evidence and image support.
- Complaint status.
- Status history.
- Complaint ownership.
- Status transition validation.
- Automatic notification integration.

The application also contains business logic that controls how complaints move through the system.

### 3.3.4 Assignments Application

The `assignments` application manages the allocation of complaints to field staff.

Its responsibilities include:

- Validating assignment requests.
- Ensuring the assigning user has the administrator role.
- Ensuring the assigned user has the field staff role.
- Checking that the responsible department is active.
- Validating that the department matches the complaint category.
- Recording assignment information.
- Tracking assignment status.
- Integrating assignment events with complaint status updates and notifications.

The application helps establish accountability by recording who is responsible for handling each complaint.

### 3.3.5 Notifications Application

The `notifications` application manages communication about complaint-related events.

It supports:

- Creating notification records.
- Associating notifications with recipients.
- Linking notifications to complaints.
- Listing notifications for authenticated users.
- Counting unread notifications.
- Marking notifications as read.
- Preventing users from accessing notifications belonging to other users.

The notification system is integrated with complaint submission, review, assignment and status transitions.

## 3.4 Separation of Responsibilities

The applications are separated according to their responsibilities.

| Application | Main responsibility |
|---|---|
| accounts | User identity and roles |
| departments | Department information |
| complaints | Complaint lifecycle |
| assignments | Field staff allocation |
| notifications | User communication |

This separation reduces the need to place unrelated business logic in the same application.

For example, the complaints application determines when a complaint has been resolved, while the notifications application provides the reusable functionality for creating and storing a notification.

The complaints application can therefore use the notification service without needing to implement notification database operations itself.

## 3.5 Interaction Between Applications

The applications work together to support the complaint management process.

A typical workflow is:

1. A citizen submits a complaint through the complaints functionality.
2. The complaint is associated with the citizen's account.
3. An administrator reviews the complaint.
4. The complaint is directed to the appropriate department.
5. The administrator assigns the complaint to field staff.
6. The assigned field staff member starts working on it.
7. The field staff member updates the complaint to resolved.
8. The administrator closes the complaint.
9. The notifications application records relevant updates for the affected users.

The workflow relies on relationships between accounts, departments, complaints, assignments and notifications.

## 3.6 Service Layer and Business Logic

MtaaSmart AI uses service functions to organise important business operations.

A service function contains application logic that can be reused by different parts of the backend.

For example:

- `submit_complaint()` handles complaint submission.
- `change_complaint_status()` handles complaint status transitions.
- `create_assignment()` handles complaint assignment.
- `create_notification()` creates notification records.

### Why use service functions?

Without reusable services, business logic could become duplicated across API views and other application components.

This can make the system harder to maintain and test.

By placing important operations in service functions:

- Business rules can be centralised.
- Operations can be reused.
- Views can remain focused on handling HTTP requests and responses.
- Related database operations can be managed together.
- Testing becomes more straightforward.

## 3.7 Database Relationships Between Applications

The applications are connected through database relationships.

Examples include:

- A complaint is associated with the user who reported it.
- A complaint can be associated with a department.
- An assignment links a complaint to an assigned field staff member.
- A notification belongs to a recipient.
- A notification is linked to the complaint that generated it.
- Complaint status history records changes made by users.

Django's ForeignKey relationships allow related database records to be connected while maintaining referential integrity.

The custom user model is referenced using Django's configured user model rather than directly importing Django's default user class.

## 3.8 Backend Architecture Benefits

The architecture provides a foundation for future development.

It makes it easier to:

1. Introduce new complaint management features.
2. Add AI services without redesigning the entire backend.
3. Develop separate APIs for different user roles.
4. Expand department and assignment functionality.
5. Add reporting and analytics modules.
6. Test individual application components.
7. Maintain the system as its functionality grows.

**End of Section 3 – Backend Architecture and Django Application Structure**



# 4. USER MANAGEMENT, CUSTOM USER MODEL AND ROLE-BASED ACCESS CONTROL

## 4.1 Introduction

User management is a fundamental part of MtaaSmart AI because different users interact with the platform in different ways.

A citizen submits community complaints, an administrator manages the complaint process, and field staff handle complaints assigned to them.

The backend must therefore identify each user and control which operations they are permitted to perform.

To achieve this, MtaaSmart AI uses a custom Django user model with role-based access control.

## 4.2 Why a Custom User Model Was Necessary

Django provides a built-in user model that supports authentication, passwords, usernames, email addresses and other account information.

However, MtaaSmart AI requires additional user functionality, particularly the ability to distinguish between citizens, administrators and field staff.

Instead of relying entirely on Django's default user model, we created a custom user model in the `accounts` application.

The model is referenced as:

```python
AUTH_USER_MODEL = 'accounts.User'
```

This setting tells Django that the application uses the `User` model defined inside the `accounts` app.

### Why this approach?

A custom user model provides flexibility to extend account functionality according to application requirements.

It also allows other applications to reference the same custom user model consistently.

For example, complaints need to identify who submitted a complaint, assignments need to identify who is assigned to handle it, and notifications need to identify who should receive an alert.

All these relationships use the configured custom user model.

**Important architectural decision:** Choosing a custom user model early in a Django project is important. Changing the user model after creating and migrating many dependent applications can be complicated because several database relationships may already depend on it.

## 4.3 User Roles

MtaaSmart AI implements three main user roles.

### 4.3.1 Citizen (CITIZEN)

Citizens are the primary users who report problems affecting their communities.

Their responsibilities include:

- Creating an account.
- Submitting complaints.
- Providing descriptions of reported problems.
- Providing complaint locations.
- Supplying supporting evidence where applicable.
- Viewing their complaint progress.
- Receiving notifications about complaint activities.

Citizens do not have permission to administer the complaint workflow or assign complaints to field staff.

### 4.3.2 Administrator (ADMIN)

Administrators oversee the complaint management process.

Their responsibilities include:

- Reviewing submitted complaints.
- Moving complaints through permitted workflow stages.
- Assigning complaints to field staff.
- Managing complaint progress.
- Closing resolved complaints.
- Monitoring complaint activities.

Administrative permissions are controlled through the application's role and permission logic.

A user's application role should not automatically be confused with Django's built-in `is_staff` or `is_superuser` flags. Those Django flags have separate purposes relating to administration-site access and privileged account operations.

### 4.3.3 Field Staff (FIELD_STAFF)

Field staff members handle complaints assigned to them.

Their responsibilities include:

- Receiving complaint assignments.
- Inspecting reported problems.
- Starting assigned work.
- Updating complaint progress.
- Marking completed work as resolved.

Field staff are restricted to the complaints assigned to them through active assignments.

They cannot independently assign complaints or administer the entire complaint workflow.

## 4.4 Configuring the Custom User Model

The custom user model is defined in the `accounts` application.

Django is configured to use it through the `AUTH_USER_MODEL` setting in the project settings.

```python
# Tell Django to use the custom User model
# defined inside the accounts application.
AUTH_USER_MODEL = 'accounts.User'
```

### Explanation

- `AUTH_USER_MODEL` is a Django configuration setting.
- `accounts` identifies the Django application containing the model.
- `User` identifies the model class.

The resulting model reference is:

```text
accounts.User
```

This is important because the default Django user model is no longer the primary user model for this project.

Other applications should reference the configured user model rather than hardcoding a dependency on Django's default user class.

For example, application models can use:

```python
# Import Django settings to access the configured user model.
from django.conf import settings

# Reference the configured user model in a relationship.
settings.AUTH_USER_MODEL
```

This makes relationships compatible with the custom user model.

## 4.5 Retrieving the Custom User Model

Django provides `get_user_model()` to retrieve the currently configured user model.

Example:

```python
# Import Django's helper for retrieving the active user model.
from django.contrib.auth import get_user_model

# Retrieve the custom User model configured by Django.
User = get_user_model()
```

This approach is useful when writing reusable application code and testing user-related functionality.

It avoids assuming that the project uses Django's default user model.

## 4.6 Test Accounts and Role Verification

During development, test accounts were created to verify the behaviour of the different user roles.

The following accounts were used:

| Username | Application role | Purpose |
|---|---|---|
| Mary | ADMIN | Test administrator operations |
| test_citizen | CITIZEN | Test citizen operations |
| test_field_staff | FIELD_STAFF | Test field staff operations |
| test_field_staff_2 | FIELD_STAFF | Test another field staff account |

These accounts made it possible to test the complaint workflow using different user identities.

For example:

- The citizen submitted complaints.
- The administrator reviewed and assigned complaints.
- Field staff members handled assigned complaints.

Using separate accounts allowed permission checks to be tested under realistic application conditions.

## 4.7 Role-Based Access Control

Role-based access control (RBAC) is an approach to application security in which permissions are determined by a user's assigned role.

MtaaSmart AI uses role-based restrictions to control access to important business operations.

Examples include:

| Operation | Citizen | Administrator | Field staff |
|---|---|---|---|
| Submit complaint | Yes | According to application permissions | According to application permissions |
| Review complaint | No | Yes | No |
| Assign complaint | No | Yes | No |
| Start assigned work | No | Yes, subject to workflow rules | Yes, if actively assigned |
| Resolve assigned complaint | No | Yes, subject to workflow rules | Yes, if actively assigned |
| Close complaint | No | Yes | No |
| Access own notifications | Yes | Yes | Yes |

The table describes the intended role restrictions. Actual access is enforced through the application's permission and service logic.

## 4.8 Why Role-Based Access Control Matters

Without role-based restrictions, any authenticated user could potentially perform operations outside their responsibilities.

For example, a citizen should not be able to assign a complaint to field staff simply by sending a direct API request.

Likewise, a field staff member should not be able to update an unrelated complaint.

Role-based access control helps protect the application against unauthorised actions and maintains accountability.

## 4.9 Authentication and JWT

MtaaSmart AI includes Django REST Framework Simple JWT as a dependency for token-based authentication.

JSON Web Tokens (JWT) provide a mechanism for authenticating API requests.

In a typical JWT-based workflow:

1. A user authenticates using their account credentials.
2. The backend validates those credentials.
3. The backend issues authentication tokens.
4. The client includes an access token in subsequent API requests.
5. The backend validates the token and identifies the authenticated user.

JWT authentication is useful when a separate frontend communicates with the Django REST API.

Authentication and authorisation serve different purposes:

- **Authentication:** Establishes who the user is.
- **Authorisation:** Determines what the authenticated user is allowed to do.

Both are necessary for securing MtaaSmart AI.

## 4.10 Relationship Between User Management and Other Applications

The custom user model is central to the backend architecture.

Its relationships with other applications include:

### Accounts and Complaints

A complaint records the user who submitted it.

This allows the system to identify the original complainant and restrict complaint-related information appropriately.

### Accounts and Assignments

An assignment identifies the field staff member responsible for handling a complaint.

It also records the administrator responsible for making the assignment.

### Accounts and Notifications

Each notification has a recipient.

This allows the application to retrieve notifications belonging to the currently authenticated user.

### Accounts and Complaint History

Complaint status history records the user responsible for a status change.

This provides accountability and makes it possible to trace who performed important workflow actions.

## 4.11 Verification of the User Management Foundation

The custom user model was successfully used throughout the backend implementation.

Development testing demonstrated that the application could:

- Retrieve users using Django's configured user model.
- Distinguish citizens, administrators and field staff.
- Associate complaints with their reporting users.
- Associate assignments with field staff.
- Record users responsible for complaint status changes.
- Associate notifications with their intended recipients.
- Apply user-specific access restrictions.

These relationships form the foundation for the complaint management, assignment and notification modules.

**End of Section 4 – User Management, Custom User Model and Role-Based Access Control**



## 5. Department Management and Complaint Categorisation

### 5.1 Purpose of Department Management

MtaaSmart AI uses departments to organise community complaints according to the public service area responsible for addressing them.

A complaint about water supply should be handled by the relevant water department, while a complaint about blocked drainage should be directed to the drainage department.

This structure helps ensure that complaints are routed to the appropriate teams instead of being handled without clear responsibility.

Department management is therefore an important part of the complaint assignment and resolution workflow.

### 5.2 Departments Configured in the System

The project includes the following active departments:

| Department Code | Department Name |
|---|---|
| WATER | Water and Sanitation |
| DRAINAGE | Drainage |
| ROADS | Roads |
| WASTE | Waste Management |
| HEALTH | Health |
| LIGHTING | Street Lighting |
| ENV | Environment |
| OTHER | Other / General Services |

These departments represent the different service areas covered by the community reporting platform.

The department records are stored in the database and are used when processing and assigning complaints.

### 5.3 Complaint Categorisation

When a citizen submits a complaint, the complaint is associated with a category that describes the type of problem being reported.

Examples include:

- Water-related problems.
- Blocked drainage.
- Damaged roads.
- Waste management problems.
- Street lighting issues.
- Environmental concerns.
- Other community-related problems.

Categorisation makes it easier for administrators to identify the responsible department and select an appropriate field staff member.

### 5.4 Category-to-Department Mapping

The assignment service contains a category-to-department mapping called `CATEGORY_DEPARTMENT_MAPPING`.

Its purpose is to connect complaint categories with the departments responsible for handling them.

This mapping is important because a complaint should not be assigned to a department that does not match the nature of the reported problem.

For example, a water-related complaint should be routed to Water and Sanitation rather than Roads.

The mapping is used during assignment validation. The system checks that the selected department corresponds to the complaint category.

One example from the project is the `OTHER` category, which is associated with the Other / General Services department.

### 5.5 Department Validation During Assignment

Department validation is performed as part of the complaint assignment process in `assignments/services.py`.

Before an assignment is created, the service validates important conditions, including:

1. The person creating the assignment must have the administrator role.
2. The selected field staff member must have the FIELD_STAFF role.
3. The complaint must be in the `UNDER_REVIEW` status.
4. The selected department must be active.
5. The selected department must match the complaint category.

These checks prevent invalid assignments and help maintain consistency between complaints, departments and field staff.

### 5.6 Why This Design Matters

The department management structure provides several benefits:

- **Accountability:** Each complaint can be associated with a responsible service department.
- **Correct routing:** Complaints are directed to teams that handle the relevant service area.
- **Data organisation:** Administrators can organise and review complaints by department.
- **Assignment validation:** The backend prevents assignments to departments that do not match complaint categories.
- **Future reporting:** Department-based records can support analysis of complaint volumes, resolution progress and service delivery.

### 5.7 Relationship with Other Components

Department management works together with several other parts of the backend:

- **Complaints:** Each complaint has a category that helps determine its responsible department.
- **Assignments:** The assignment service validates the department before creating an assignment.
- **Accounts:** Field staff members are selected as the people responsible for handling assigned complaints.
- **Notifications:** When an assignment is created, the assigned field staff member receives a notification.

This integration allows MtaaSmart AI to move beyond simply collecting complaints and provides a structured process for directing them towards resolution.

### 5.8 Implementation Status

The department records, category-to-department mapping and department validation during assignment have been implemented and tested as part of the backend workflow.

The department structure also provides a foundation for future department-level dashboards, performance reports and AI-powered analysis.


## 6. Complaint Management and Lifecycle

### 6.1 Purpose of Complaint Management

The complaint management module is one of the central components of MtaaSmart AI.

It is responsible for handling community complaints from the moment citizens submit them until they are resolved, closed, rejected or reopened.

The module provides the foundation for tracking community problems, monitoring their progress and maintaining accountability throughout the resolution process.

The main responsibilities include:

- Receiving complaints submitted by citizens.
- Storing complaint information in the database.
- Tracking complaint statuses.
- Validating status transitions.
- Recording changes in complaint status.
- Controlling which users can perform particular operations.
- Integrating with assignments and notifications.

### 6.2 Complaint Lifecycle

A complaint follows a defined lifecycle.

The implemented status choices are:

| Status | Meaning |
|---|---|
| SUBMITTED | The citizen has submitted the complaint. |
| UNDER_REVIEW | An administrator is reviewing the complaint. |
| ASSIGNED | The complaint has been assigned to a field staff member. |
| IN_PROGRESS | The assigned field staff member has started working on it. |
| RESOLVED | The reported problem has been addressed. |
| CLOSED | The complaint has been formally closed. |
| REJECTED | The complaint has been rejected. |
| REOPENED | A previously resolved, closed or rejected complaint has been reopened for further review. |

The intended workflow is:

1. A citizen submits a complaint.
2. The complaint enters `SUBMITTED`.
3. An administrator reviews it, moving it to `UNDER_REVIEW`.
4. The administrator assigns it to an appropriate field staff member.
5. The complaint moves to `ASSIGNED`.
6. The assigned field staff member starts working on it, moving it to `IN_PROGRESS`.
7. The field staff member marks the work as `RESOLVED`.
8. An administrator can close the complaint.
9. Where necessary, a previously resolved, closed or rejected complaint can be reopened.

This lifecycle ensures that complaints follow a controlled process instead of allowing arbitrary status changes.

### 6.3 Status Transition Validation

MtaaSmart AI does not allow every status to transition into every other status.

The backend uses an allowed-transition structure to define which status changes are valid.

The implemented transitions are:

| Current Status | Allowed Next Status |
|---|---|
| SUBMITTED | UNDER_REVIEW, REJECTED |
| UNDER_REVIEW | ASSIGNED, REJECTED |
| ASSIGNED | IN_PROGRESS |
| IN_PROGRESS | RESOLVED |
| RESOLVED | CLOSED, REOPENED |
| CLOSED | REOPENED |
| REJECTED | REOPENED |
| REOPENED | UNDER_REVIEW, REJECTED |

For example, a complaint cannot move directly from `SUBMITTED` to `CLOSED`. It must follow the permitted workflow.

The transition validation protects the integrity of complaint records and ensures that the system follows its defined business rules.

### 6.4 Complaint Submission Service

Complaint submission is handled through the reusable `submit_complaint()` service.

Instead of placing all complaint creation logic inside an API view, the project uses a service-layer approach.

This separates business logic from HTTP request handling.

The submission process includes creating the complaint record and generating a `COMPLAINT_SUBMITTED` notification for the citizen.

The notification is created as part of the submission transaction so that the related database operations remain consistent.

### 6.5 Complaint Status Management Service

Status changes are handled by `change_complaint_status()`.

This service is responsible for enforcing the complaint lifecycle rules.

Its responsibilities include:

1. Locking the complaint record using `select_for_update()`.
2. Checking whether the requesting user is authorised to change the status.
3. Checking whether the requested transition is allowed.
4. Updating the complaint status.
5. Recording the change in complaint status history.
6. Generating the appropriate notification.
7. Closing active assignments when a complaint becomes `CLOSED`.

The service uses database transaction management to help ensure that related changes succeed or fail together.

### 6.6 Database Locking and Transaction Safety

The status management service uses `select_for_update()` to lock the complaint record while processing a status change.

This is important when multiple requests might attempt to modify the same complaint at the same time.

Without appropriate locking, concurrent requests could interfere with each other and produce inconsistent results.

The service also uses transaction management to group related database operations.

For example, updating a complaint status, recording its history and creating the corresponding notification should be treated as one coordinated operation.

### 6.7 Complaint Status History

MtaaSmart AI maintains complaint status history so that changes can be tracked over time.

Rather than keeping only the latest status, the system records status changes as the complaint moves through its lifecycle.

This provides a record of the complaint's progress and supports accountability.

Status history is useful for:

- Understanding how a complaint progressed.
- Reviewing previous status changes.
- Investigating complaints that take longer to resolve.
- Supporting administrative monitoring.
- Providing a foundation for future reporting and analytics.

### 6.8 Role-Based Complaint Status Permissions

Status changes are controlled according to the user's role.

**Administrators**

Administrators can perform valid status transitions, subject to the configured transition rules.

**Field staff**

Field staff members have more restricted permissions.

They can:

- Move an assigned complaint from `ASSIGNED` to `IN_PROGRESS`.
- Move a complaint from `IN_PROGRESS` to `RESOLVED`.

These operations are permitted only when the field staff member owns an active assignment for that complaint.

**Citizens**

Citizens can submit and track their complaints, but they cannot directly change complaint statuses.

This separation of responsibilities helps prevent unauthorised modifications.

### 6.9 Reopening Complaints

The system supports reopening complaints that have reached certain later stages of the lifecycle.

The following transitions are supported:

- `RESOLVED` to `REOPENED`.
- `CLOSED` to `REOPENED`.
- `REJECTED` to `REOPENED`.

A reopened complaint can then move to `UNDER_REVIEW` or `REJECTED`.

This feature is important because a complaint may require further attention after an initial resolution, closure or rejection.

### 6.10 Relationship with Other Modules

The complaint management module integrates with the other backend applications:

- **Accounts:** Identifies the citizen who reported the complaint and the users authorised to manage it.
- **Departments:** Supports categorisation and routing to the appropriate service department.
- **Assignments:** Connects complaints to responsible field staff members.
- **Notifications:** Informs relevant users when important complaint events occur.

These relationships allow the complaint module to coordinate the complete reporting and resolution process.

### 6.11 Implementation and Verification

The complaint management workflow has been implemented and tested through backend operations.

Testing has covered:

- Complaint submission.
- Status updates.
- Valid and invalid status transitions.
- Role-based status permissions.
- Field staff assignment ownership checks.
- Status history recording.
- Reopening complaints.
- Notification generation during lifecycle changes.
- Assignment completion when complaints are closed.

The successful execution of these operations demonstrates that the complaint lifecycle is functioning as a coordinated backend process.



## 7. Assignment Management

### 7.1 Purpose of the Assignment Module

The assignment module connects community complaints to the field staff members responsible for handling them.

Submitting a complaint is only the first step. For a complaint to be addressed, it must be directed to an appropriate department and assigned to someone responsible for taking action.

The assignment module manages this process.

Its main responsibilities include:

- Assigning complaints to field staff members.
- Ensuring that only authorised administrators create assignments.
- Validating the selected field staff member.
- Checking that the complaint is ready for assignment.
- Ensuring that the department matches the complaint category.
- Recording assignment information.
- Notifying assigned field staff.
- Managing assignment completion.

### 7.2 Assignment Creation Service

Assignment creation is handled by the reusable `create_assignment()` service in:

`assignments/services.py`

The service contains the business logic required to create and validate assignments.

Using a service function keeps assignment rules separate from API views and makes the logic reusable.

The service uses `transaction.atomic` to group the assignment-related database operations into a single transaction.

This helps ensure that a partially completed assignment process does not leave inconsistent records.

### 7.3 Assignment Validation

Before creating an assignment, the service performs several checks.

**1. Administrator authorisation**

The user creating the assignment must have the `ADMIN` role.

This prevents citizens and field staff members from assigning complaints.

**2. Field staff validation**

The selected user must have the `FIELD_STAFF` role.

This ensures that complaints are assigned to users authorised to carry out field work.

**3. Complaint status validation**

The complaint must be in the `UNDER_REVIEW` status before it can be assigned.

This ensures that the complaint has passed through the review stage.

**4. Department validation**

The selected department must be active.

An inactive department cannot be used for a new assignment.

**5. Category and department matching**

The selected department must correspond to the complaint category according to `CATEGORY_DEPARTMENT_MAPPING`.

This prevents complaints from being routed to unrelated departments.

### 7.4 Assignment Creation Workflow

The assignment process follows these steps:

1. An administrator selects a complaint that is under review.
2. The administrator selects a field staff member.
3. The administrator selects the appropriate department.
4. The backend locks the complaint record for the assignment operation.
5. The service validates the administrator's role.
6. The service validates the field staff member's role.
7. The service checks the complaint status.
8. The service validates the department and category relationship.
9. The assignment record is created.
10. The complaint's department is updated.
11. The complaint status is changed to `ASSIGNED`.
12. The assigned field staff member receives a notification.
13. The citizen receives a separate notification about the assignment.

This process ensures that assignment creation and complaint status management work together.

### 7.5 Database Transactions and Consistency

The `create_assignment()` service uses `transaction.atomic`.

It also locks the complaint using `select_for_update()` while processing the assignment.

These mechanisms help protect the assignment workflow from inconsistent changes.

For example, the assignment service creates the assignment and triggers the complaint status change. If a later operation fails, the enclosing transaction allows the related database changes to roll back together.

This is particularly important because assignment creation involves several connected records and operations.

### 7.6 Assignment Notifications

After an assignment is created, the system generates a notification for the assigned field staff member.

The notification contains:

- **Title:** New Complaint Assignment
- **Message:** You have been assigned the complaint "[complaint title]" under [department].
- **Type:** `COMPLAINT_ASSIGNED`

The complaint status change also generates a separate notification for the citizen.

This distinction ensures that each user receives information relevant to their role.

The field staff member is informed that work has been assigned to them, while the citizen is informed that their complaint has been assigned.

### 7.7 Assignment Ownership and Field Staff Permissions

The assignment module also supports the complaint status permission system.

A field staff member can move a complaint to `IN_PROGRESS` or `RESOLVED` only when they own an active assignment for that complaint.

This prevents one field staff member from updating the progress of another person's assignment.

The ownership check connects assignment records with complaint status permissions.

### 7.8 Assignment Completion

When a complaint moves to `CLOSED`, the complaint status management service closes its active assignments.

This ensures that assignments do not remain active after the complaint has been formally closed.

During testing, the assignment associated with complaint ID 5 was verified as `COMPLETED` after the complaint reached the `CLOSED` status.

This confirmed that complaint closure and assignment completion were integrated successfully.

### 7.9 Relationship with Other Modules

The assignment module works closely with the following components:

- **Accounts:** Provides administrator and field staff user records.
- **Complaints:** Provides the complaint being assigned and its current status.
- **Departments:** Determines the responsible service department.
- **Notifications:** Informs field staff and citizens about assignment events.

This integration makes assignments part of the overall complaint lifecycle rather than an isolated operation.

### 7.10 Implementation and Verification

The assignment workflow has been implemented and tested.

Verified functionality includes:

- Administrator-controlled assignment creation.
- Field staff role validation.
- Complaint status validation before assignment.
- Active department validation.
- Category-to-department matching.
- Assignment record creation.
- Complaint department updates.
- Automatic transition to `ASSIGNED`.
- Notification to assigned field staff.
- Separate notification to the citizen.
- Assignment ownership checks.
- Assignment completion when the complaint is closed.

These features provide a structured way to distribute community complaints to the people responsible for resolving them.


## 8. Notification System

### 8.1 Purpose of the Notification System

The notification system keeps users informed about important events that occur during the complaint lifecycle.

When a citizen submits a complaint, receives an update, or has a complaint assigned to a department, the system creates a notification.

Field staff members also receive notifications when complaints are assigned to them.

The notification system supports communication between the backend and its users without requiring users to continuously check complaint records for changes.

Its main responsibilities include:

- Creating notifications when important events occur.
- Delivering notifications to the correct users.
- Retrieving notifications belonging to the authenticated user.
- Tracking whether notifications have been read.
- Counting unread notifications.
- Preventing users from accessing other users' notifications.

### 8.2 Notification Database Model

The notification model is implemented in:

`notifications/models.py`

The model stores the information required to identify a notification, its recipient and the complaint associated with the event.

The implemented fields are:

| Field | Purpose |
|---|---|
| recipient | Identifies the user who receives the notification. |
| complaint | Links the notification to the related complaint. |
| title | Stores the notification heading. |
| message | Stores the notification content. |
| notification_type | Identifies the event that generated the notification. |
| is_read | Tracks whether the notification has been read. |
| created_at | Records when the notification was created. |

The `recipient` field references the configured user model through `settings.AUTH_USER_MODEL`.

The `complaint` field references the complaint model.

The `is_read` field is a BooleanField with a default value of `False`. This means a newly created notification is unread unless its state is changed later.

The `created_at` field uses `auto_now_add=True`, allowing Django to record the creation timestamp automatically.

The model also includes a string representation using the notification title and recipient.

### 8.3 Notification Types

The system uses notification types to distinguish between different complaint events.

The implemented notification types are:

| Notification Type | Meaning |
|---|---|
| COMPLAINT_SUBMITTED | A citizen has submitted a complaint. |
| COMPLAINT_REVIEWED | A complaint has been reviewed. |
| COMPLAINT_ASSIGNED | A complaint has been assigned. |
| WORK_STARTED | Work on a complaint has started. |
| COMPLAINT_RESOLVED | A complaint has been marked as resolved. |
| COMPLAINT_CLOSED | A complaint has been closed. |
| COMPLAINT_REJECTED | A complaint has been rejected. |
| COMPLAINT_REOPENED | A complaint has been reopened. |

Using predefined notification types makes it easier for the frontend to identify the event represented by each notification.

### 8.4 Reusable Notification Service

Notification creation is centralised in:

`notifications/services.py`

The project implements a reusable function called:

`create_notification()`

It accepts keyword-only arguments:

- `recipient`
- `complaint`
- `title`
- `message`
- `notification_type`

The function creates a Notification database record using `Notification.objects.create()` and returns the newly created notification.

Centralising notification creation has several benefits:

1. It avoids repeating database creation logic in multiple modules.
2. It provides one consistent way of creating notifications.
3. It makes the notification functionality reusable.
4. It makes future changes to notification creation easier to maintain.

The complaint submission, complaint status management and assignment services use this shared notification service.

### 8.5 Notification Generation During the Complaint Lifecycle

Notifications are generated automatically when important complaint events occur.

**When a citizen submits a complaint**

The `submit_complaint()` service creates a notification for the citizen.

Its type is `COMPLAINT_SUBMITTED`.

**When an administrator reviews a complaint**

The complaint status service creates a `COMPLAINT_REVIEWED` notification.

**When a complaint is assigned**

Two separate notifications are generated:

- The assigned field staff member receives a `COMPLAINT_ASSIGNED` notification from the assignment service.
- The citizen receives a separate `COMPLAINT_ASSIGNED` notification through the complaint status service.

**When work starts**

The citizen receives a `WORK_STARTED` notification.

**When a complaint is resolved**

The citizen receives a `COMPLAINT_RESOLVED` notification.

**When a complaint is closed**

The citizen receives a `COMPLAINT_CLOSED` notification.

**When a complaint is rejected**

The citizen receives a `COMPLAINT_REJECTED` notification.

**When a complaint is reopened**

The citizen receives a `COMPLAINT_REOPENED` notification.

The messages generated by the complaint status service follow a consistent structure:

`Your complaint "[complaint title]" has been updated to [status display].`

### 8.6 Notification Serializer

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

This prevents API clients from changing these values through the serializer.

In particular, the recipient is controlled by the backend rather than being freely selected by an API user.

### 8.7 Notification API Views

The notification API views are implemented in:

`notifications/views.py`

The project includes three main views.

#### A. NotificationListView

This view allows authenticated users to retrieve their notifications.

It uses DRF's `ListAPIView` and requires `IsAuthenticated` permission.

Its `get_queryset()` method filters notification records using:

`recipient=self.request.user`

It also orders notifications by creation time, with the newest notifications appearing first.

This filtering is important because users should only retrieve notifications addressed to them.

#### B. MarkNotificationAsReadView

This view allows a user to mark one of their notifications as read.

It uses DRF's `APIView` and requires authentication.

The view retrieves a notification using both its primary key and the authenticated user as its recipient.

The lookup follows this ownership rule:

`get_object_or_404(Notification, pk=pk, recipient=request.user)`

If the notification belongs to the authenticated user, the view updates:

`is_read=True`

It saves only the `is_read` field using `update_fields`.

The updated notification is then returned through the serializer.

If the notification does not exist or belongs to another user, the lookup returns HTTP 404.

This protects notification ownership and prevents users from modifying another user's notification.

#### C. UnreadNotificationCountView

This view returns the number of unread notifications belonging to the authenticated user.

It filters notifications using:

- The authenticated user as recipient.
- `is_read=False`.

It then counts the matching records.

The API response uses the following structure:

`{"unread_count": 0}`

The number shown is dynamic and changes as notifications are marked as read or new notifications are created.

### 8.8 Notification API URLs

The notification routes are defined in:

`notifications/urls.py`

The implemented endpoints are:

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/notifications/` | Retrieve the authenticated user's notifications. |
| GET | `/notifications/unread-count/` | Retrieve the user's unread notification count. |
| PATCH | `/notifications/<int:pk>/read/` | Mark one of the user's notifications as read. |

The notification routes are registered under the `/notifications/` prefix in the project's root URL configuration.

### 8.9 Notification Administration

The notification model is registered in:

`notifications/admin.py`

A customised `NotificationAdmin` class makes notification records easier to inspect through the Django administration interface.

The administration configuration includes:

- **list_display:** title, recipient, complaint, notification type, read status and creation time.
- **list_filter:** notification type, read status and creation time.
- **search_fields:** title, message and recipient username.
- **list_editable:** read status.
- **ordering:** newest notifications first.

This makes it easier for administrators and developers to inspect notification records while testing and maintaining the system.

### 8.10 Database Migration

During implementation, `COMPLAINT_REJECTED` was added to the notification type choices.

Because the notification type field is stored in the database model definition, Django generated a migration to record the model change.

The migration was:

`0002_alter_notification_notification_type`

It was applied successfully.

The migration status was verified as:

- `0001_initial` — applied.
- `0002_alter_notification_notification_type` — applied.

This confirmed that the notification schema was up to date with the model definition.

### 8.11 Notification Security

The notification API uses authentication and recipient-based filtering to protect notification data.

The security controls include:

1. All three notification views require authenticated access.
2. The notification list returns only records belonging to the authenticated user.
3. The unread count includes only the authenticated user's unread notifications.
4. The mark-as-read endpoint checks both the notification ID and its recipient.
5. The recipient field is read-only in the serializer.

An important security test involved attempting to mark another user's notification as read.

The authenticated citizen attempted to access a notification belonging to a field staff member.

The request returned HTTP 404 because the notification did not belong to the authenticated user.

This confirmed that the endpoint does not expose another user's notification through an ID lookup.

### 8.12 Testing the Notification Lifecycle

The notification system was tested using Django's application shell and Django REST Framework's `APIClient`.

The tests followed the complaint lifecycle and checked whether the correct notifications were generated.

The main test complaint was:

| Property | Value |
|---|---|
| Complaint ID | 5 |
| Title | Broken public water tap |
| Category | OTHER |
| Location | Test Community, Nairobi |
| Reported by | test_citizen |

The complaint progressed through its lifecycle, generating notifications for the relevant users.

The following events were verified:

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

The test confirmed that the notification records were created with the expected notification types and recipients.

### 8.13 Verified Notification Test Results

The lifecycle test produced ten notifications associated with complaint ID 5.

| Recipient | Number of Notifications |
|---|---:|
| Citizen (`test_citizen`) | 9 |
| Field staff (`test_field_staff`) | 1 |
| **Total** | **10** |

The test also confirmed that the notifications were initially unread.

Additional API tests produced the following results:

| Test | Verified Result |
|---|---|
| Retrieve notifications as citizen | HTTP 200 |
| Number of records returned in that test | 11 |
| Retrieve unread notification count | HTTP 200 |
| Initial unread count | 10 |
| Mark an owned notification as read | HTTP 200 |
| Notification `is_read` after update | True |
| Unread count after marking it read | 9 |
| Attempt to mark another user's notification as read | HTTP 404 |

The notification list returned 11 records for the citizen because the user's notification history also contained a notification unrelated to the ten records associated with complaint ID 5.

The test further confirmed that the citizen's notification response did not include the field staff member's assignment notification.

### 8.14 Challenges and Important Implementation Lessons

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

Testing the notification model alone would not have been sufficient. The API endpoints also needed to be tested to confirm authentication, filtering, ownership and unread-count behaviour.

### 8.15 Implementation Status

The notification backend has been implemented and tested.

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
- API verification and cross-user access testing.

The notification backend provides a foundation for future frontend notification displays, unread badges and real-time notification features.


## 9. API Architecture and Backend Communication

### 9.1 Purpose of the API Layer

MtaaSmart AI uses Django REST Framework (DRF) to expose backend functionality through HTTP API endpoints.

The API layer acts as the communication interface between the backend and clients such as the future React frontend.

Instead of allowing the frontend to communicate directly with the database, requests are sent to the backend. Django processes the requests, applies business rules, interacts with the database and returns responses.

This architecture separates the user interface from the application logic and database operations.

### 9.2 How an API Request Is Processed

A typical API request follows this sequence:

1. A client sends an HTTP request to a backend endpoint.
2. Django receives the request through its URL configuration.
3. The URL configuration directs the request to the appropriate view.
4. The view checks authentication and permissions where required.
5. The view validates incoming data through a serializer where applicable.
6. The view calls the relevant application logic or service.
7. The service performs the required operations.
8. Django interacts with PostgreSQL when database operations are needed.
9. The view returns an HTTP response, often containing serialized data.

This structure allows each component to have a clearly defined responsibility.

### 9.3 Role of Django REST Framework

Django REST Framework provides the tools used to build the project's API layer.

Important DRF components used in the backend include:

**API Views**

Views receive HTTP requests and determine how the backend should respond.

The notification implementation, for example, uses:

- `generics.ListAPIView` for retrieving notification lists.
- `APIView` for marking notifications as read and retrieving unread counts.

**Serializers**

Serializers convert Django model instances into data that can be returned through an API.

They also help control which fields are exposed and which fields can be modified through incoming requests.

The `NotificationSerializer` is one example.

**Permissions**

Permissions control whether a request is allowed to access a particular view.

The notification endpoints use `IsAuthenticated` to require authenticated users.

**API Responses**

Views return structured responses with appropriate HTTP status codes.

For example, a successful notification retrieval returns HTTP 200.

### 9.4 HTTP Methods and Their Responsibilities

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

### 9.5 Authentication and JWT

MtaaSmart AI uses Django REST Framework together with SimpleJWT to support token-based authentication.

JWT stands for JSON Web Token.

The general authentication process is:

1. A user submits their login credentials.
2. The backend verifies the credentials.
3. The authentication system issues tokens when authentication succeeds.
4. The client uses the access token when making protected API requests.
5. The backend validates the token and identifies the authenticated user.
6. The relevant permissions and business rules are applied.

The access token allows the client to make authenticated requests without sending the user's password with every request.

The project also uses role-based access control to determine which operations the authenticated user can perform.

### 9.6 API Security and Access Control

The API layer is an important security boundary.

MtaaSmart AI applies authentication and permission checks before allowing users to access protected functionality.

Examples from the implemented notification API include:

- Requiring authentication before retrieving notifications.
- Filtering notification records by the authenticated user.
- Restricting notification updates to their rightful recipients.
- Preventing clients from changing the notification recipient through the serializer.

The complaint and assignment services also enforce role-based business rules.

This means security is not limited to checking whether someone is logged in. The backend also checks what that person is authorised to do.

### 9.7 Service Layer and API Views

The project separates request handling from business logic through reusable service functions.

Examples include:

| Service | Responsibility |
|---|---|
| `submit_complaint()` | Handles complaint submission. |
| `change_complaint_status()` | Validates and processes complaint status changes. |
| `create_assignment()` | Validates and creates complaint assignments. |
| `create_notification()` | Creates notification records. |

This separation has several benefits:

- Keeps API views easier to maintain.
- Reduces repeated business logic.
- Allows services to be reused by different parts of the application.
- Makes business rules easier to test.
- Keeps database operations organised.

### 9.8 Implemented Notification API Endpoints

The notification application provides three verified endpoints.

| Method | Endpoint | Function |
|---|---|---|
| GET | `/notifications/` | Retrieves notifications belonging to the authenticated user. |
| GET | `/notifications/unread-count/` | Returns the number of unread notifications. |
| PATCH | `/notifications/<int:pk>/read/` | Marks an owned notification as read. |

These endpoints were tested using Django REST Framework's `APIClient`.

The tests confirmed successful responses and the expected access restrictions.

### 9.9 API Testing Approach

The backend has been tested using a combination of Django's application shell and DRF's `APIClient`.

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

For API tests using the default `testserver` host, the testing requests were executed with an appropriate `ALLOWED_HOSTS` override:

`override_settings(ALLOWED_HOSTS=['testserver'])`

This allowed the test client to make requests using its test host without permanently changing the project's normal host configuration.

### 9.10 HTTP Response Codes Observed

The notification API tests verified the following response codes:

| HTTP Status | Meaning | Example |
|---|---|---|
| 200 | OK | Notification retrieval and successful read-status update. |
| 404 | Not Found | Attempt to access another user's notification through the ownership-filtered endpoint. |

HTTP status codes help clients understand whether an operation succeeded or why a requested resource could not be retrieved.

### 9.11 Current API Implementation Status

The notification API endpoints have been implemented and tested.

The complaint, assignment and other backend services have also been implemented as part of the application architecture.

The frontend integration and any additional API endpoints should be documented as they are implemented and verified.

This distinction is important: an implemented backend service does not automatically mean that a complete frontend workflow or publicly accessible API endpoint has already been completed.



## 10. Database Architecture and Data Management

### 10.1 Introduction

MtaaSmart AI uses PostgreSQL as its relational database management system.

The database stores the application's persistent information, including user accounts, departments, complaints, assignments, status history and notifications.

Django communicates with PostgreSQL through its database configuration and ORM (Object-Relational Mapper).

The ORM allows the application to work with database records through Python models instead of requiring raw SQL for every operation.

### 10.2 Why PostgreSQL Was Selected

PostgreSQL was selected instead of SQLite because MtaaSmart AI is designed as a multi-user application with related data and several connected business processes.

The choice was based on the following considerations:

**Relational data management**

The system contains related records. For example, a complaint belongs to a reporting user and can be associated with a department, assignments, status history and notifications.

A relational database is suitable for maintaining these relationships.

**Data integrity**

PostgreSQL supports constraints and relational integrity mechanisms that help maintain consistent data.

**Transactions**

The application uses database transactions when processing operations that involve multiple related changes.

For example, assignment creation involves creating an assignment, updating complaint information, changing the complaint status and generating notifications.

**Concurrent access**

The system is intended to support different users interacting with the application. PostgreSQL provides database capabilities suitable for applications with concurrent operations.

**Advanced database capabilities**

PostgreSQL provides features that can support future reporting, filtering, analytics and more complex data queries.

### 10.3 PostgreSQL Deployment Using Docker

PostgreSQL was deployed in a Docker container instead of being managed as a database installation directly on the Windows host.

The database container is:

`mtaasmart-db-v2`

The container uses the PostgreSQL image:

`postgres:18`

The database name is:

`mtaasmart_db`

Using Docker provides an isolated database environment and makes it easier to manage the database independently of the Django application.

It also supports a more reproducible development environment.

### 10.4 Understanding Docker Port Mapping

The PostgreSQL container uses port 5432 internally.

The host machine exposes the database through port 5433.

The configured mapping is:

`5433:5432`

This follows the format:

`HOST_PORT:CONTAINER_PORT`

Therefore:

- `5433` is the port exposed on the Windows host.
- `5432` is the port PostgreSQL listens on inside the container.

The Django application connects through:

`localhost:5433`

This arrangement allows the host application to connect to PostgreSQL running inside Docker.

### 10.5 Database Connection Configuration

The Django backend is configured to connect to the PostgreSQL database.

The connection requires the following information:

| Configuration | Value |
|---|---|
| Database engine | PostgreSQL |
| Database name | `mtaasmart_db` |
| Host | `localhost` |
| Host port | `5433` |
| Database username | Configured through environment settings |
| Database password | Configured through environment settings |

Database credentials should be kept outside source code and should not be committed to a public Git repository.

The project uses environment-based configuration to support separation between application code and sensitive settings.

### 10.6 Django ORM

Django's ORM provides the interface between Python application code and PostgreSQL.

Instead of manually writing SQL for every database operation, the application uses Django models and querysets.

For example, the notification application uses:

`Notification.objects.create()`

to create a notification record.

It also uses queries such as:

`Notification.objects.filter(recipient=request.user, is_read=False).count()`

to retrieve and count unread notifications belonging to the authenticated user.

These examples demonstrate how Django translates Python ORM operations into database queries.

### 10.7 Database Relationships

The application contains several related data entities.

The main relationships include:

**User and Complaint**

A complaint is associated with the citizen who reported it.

**Department and Complaint**

Complaints are categorised and associated with the appropriate department during the assignment workflow.

**Complaint and Assignment**

A complaint can have assignment records linking it to the field staff responsible for handling it.

**User and Assignment**

Assignments connect field staff members with the complaints they are responsible for handling.

**Complaint and Status History**

Status history records the progress of a complaint over time.

**User and Notification**

Each notification has a recipient who determines which user can retrieve it.

**Complaint and Notification**

Notifications are linked to the complaint associated with the event.

These relationships allow the application to maintain a connected record of each community issue and its progress.

### 10.8 Database Transactions

Transactions are important because some application operations involve multiple database changes.

The project uses `transaction.atomic` in important business processes, including assignment creation.

The complaint status service also uses transaction management and row locking.

A transaction helps ensure that related changes are committed together or rolled back when an operation fails.

For example, an assignment should not remain partially created if a subsequent operation in the assignment workflow fails.

This protects the consistency of the application's data.

### 10.9 Database Locking

The project uses Django's `select_for_update()` when processing sensitive complaint operations.

This locks the selected database row within the transaction.

The purpose is to prevent competing operations from simultaneously modifying the same complaint in ways that could produce inconsistent results.

This is particularly useful when handling complaint status changes and assignment creation.

### 10.10 Database Migrations

Django migrations manage changes to the database schema as application models evolve.

When a model is changed, Django can generate a migration describing the required schema update.

The migration is then applied to the database.

The notification application provides a verified example:

- `0001_initial` — initial notification model migration.
- `0002_alter_notification_notification_type` — updated notification type choices.

Both migrations were confirmed as applied.

Migration management ensures that the database structure stays aligned with the Django model definitions.

### 10.11 Database Connection Verification

The PostgreSQL connection was tested successfully during backend setup.

The project also repeatedly passed Django's system checks.

The latest recorded check returned:

`System check identified no issues (0 silenced).`

This confirmed that Django did not identify configuration or model-related system-check problems at that point.

### 10.12 Benefits of the Database Architecture

The chosen database architecture provides:

- Persistent storage for application records.
- Structured relationships between application entities.
- Transaction support for multi-step operations.
- Better organisation of complaint and assignment data.
- A foundation for reporting and analytics.
- Separation of the database environment from the application environment through Docker.
- A scalable foundation for future development.

### 10.13 Implementation Status

The PostgreSQL database has been configured and connected successfully to the Django backend.

The database runs in Docker, and the application uses Django's ORM and migration system to manage its data.

The project has also implemented transaction management and row locking in important business operations.

Future development will continue to extend the database as additional frontend and AI functionality is introduced.


## 11. Security, Authentication and Authorisation

### 11.1 Introduction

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
- Database transactions and row locking.

These mechanisms work together to protect the application's data and business processes.

### 11.2 Authentication

Authentication is the process of verifying the identity of a user.

MtaaSmart AI uses Django authentication together with Django REST Framework and SimpleJWT.

The authentication process is designed to work as follows:

1. A user provides login credentials.
2. The backend verifies the credentials.
3. The authentication system issues the appropriate tokens.
4. The client sends the access token when making protected API requests.
5. The backend validates the token and identifies the authenticated user.

This allows the backend to determine who is making a request before applying authorisation rules.

### 11.3 JSON Web Token Authentication

The project includes `djangorestframework-simplejwt` to support JWT authentication.

A JWT is a signed token that carries information used to establish an authenticated request.

The main token concepts are:

**Access token**

The client uses the access token when accessing protected endpoints.

**Refresh token**

A refresh token can be used to obtain a new access token when the existing access token expires, subject to the configured authentication rules.

JWT authentication is useful for applications with separate frontend and backend components because the client can authenticate API requests without maintaining a traditional server-rendered session for every operation.

### 11.4 Role-Based Access Control

MtaaSmart AI uses three main application roles:

| Role | Responsibility |
|---|---|
| CITIZEN | Submits complaints and receives updates. |
| ADMIN | Reviews complaints, manages assignments and oversees complaint progress. |
| FIELD_STAFF | Handles assigned complaints and updates their progress. |

Role-based access control ensures that different users have different responsibilities.

For example, a citizen should not be able to assign complaints to field staff, while a field staff member should not be able to update complaints assigned to another field staff member.

The backend enforces these rules through permission checks and business logic.

### 11.5 Application Roles Versus Django Administrative Flags

The project distinguishes application roles from Django's built-in administrative flags.

The application roles are:

- `CITIZEN`
- `ADMIN`
- `FIELD_STAFF`

Django also provides built-in account flags such as:

- `is_staff`
- `is_superuser`

These flags have different purposes.

`is_staff` controls whether an account can access the Django administration site, subject to the configured permissions.

`is_superuser` grants broad Django model permissions.

The application's `ADMIN` role is a business-level role used to control MtaaSmart AI operations.

These concepts should not be treated as interchangeable.

### 11.6 Authentication Is Different from Authorisation

Authentication and authorisation solve different security problems.

**Authentication** answers:

Who is making the request?

**Authorisation** answers:

Is this user allowed to perform the requested operation?

For example, a field staff member may successfully authenticate but still be denied permission to update a complaint assigned to another field staff member.

This distinction is important because a valid login does not automatically grant access to every resource or operation.

### 11.7 Notification Ownership Protection

The notification system implements recipient-based access control.

When a user retrieves their notification list, the backend filters records using the authenticated user:

`recipient=self.request.user`

This ensures that users retrieve only their own notifications.

The mark-as-read endpoint applies an additional ownership check:

`get_object_or_404(Notification, pk=pk, recipient=request.user)`

The notification ID alone is not sufficient to access a record.

The authenticated user must also be its recipient.

If a notification belongs to another user, the endpoint returns HTTP 404.

### 11.8 Serializer-Level Protection

The `NotificationSerializer` defines certain fields as read-only.

These include:

- `id`
- `recipient`
- `created_at`

Making the recipient read-only is particularly important.

It prevents an API client from attempting to change the notification recipient through the serializer.

The backend remains responsible for determining who owns each notification.

### 11.9 Assignment Ownership Protection

The assignment workflow also enforces ownership rules.

Field staff members can change complaint status only when they have an active assignment for that complaint.

The permitted field staff transitions are:

- `ASSIGNED` to `IN_PROGRESS`.
- `IN_PROGRESS` to `RESOLVED`.

A field staff member cannot update another person's assignment simply by knowing the complaint ID.

The backend checks the relationship between the authenticated user and the active assignment.

### 11.10 Administrator Authorisation

Assignment creation is restricted to users with the `ADMIN` application role.

The assignment service also checks that the selected field staff member has the `FIELD_STAFF` role.

This prevents unauthorised users from distributing complaints and helps maintain responsibility within the system.

### 11.11 Database-Level Safety

Security also involves protecting data consistency.

The project uses database transactions and row locking in important operations.

For example, assignment creation and complaint status changes use transaction management to reduce the risk of partially completed operations.

The use of `select_for_update()` helps protect complaint records from conflicting concurrent modifications.

These mechanisms complement authentication and authorisation by protecting the integrity of stored data.

### 11.12 Security Testing Performed

The project has verified several security-related behaviours.

| Test | Expected Behaviour | Verified Result |
|---|---|---|
| Retrieve notifications while authenticated | Return the user's notifications | HTTP 200 |
| Retrieve unread count while authenticated | Return the user's unread count | HTTP 200 |
| Mark an owned notification as read | Update its read status | HTTP 200 |
| Attempt to mark another user's notification as read | Deny access to the record | HTTP 404 |
| Field staff updates an assigned complaint | Allow permitted transitions | Implemented and tested |
| Field staff updates an unassigned complaint | Deny the operation | Ownership validation implemented |

The cross-user notification test was particularly important.

The citizen attempted to mark a field staff member's notification as read. The backend returned 404 because the notification was not owned by the authenticated citizen.

This demonstrated that the notification API uses record ownership checks rather than relying only on authentication.

### 11.13 Security Considerations for Future Development

As the project grows, additional security measures will be important.

Future work should include:

- Testing all role-based API permissions systematically.
- Validating uploaded images and restricting file types and sizes.
- Keeping database credentials and secret keys out of source control.
- Configuring appropriate allowed hosts and CORS policies.
- Using HTTPS in production.
- Reviewing JWT expiry and refresh-token settings.
- Applying rate limiting to sensitive endpoints.
- Auditing sensitive administrative operations.
- Testing access control across all complaint and assignment endpoints.

These are security considerations for further development and should not be confused with features already verified as complete.

### 11.14 Implementation Status

The backend has implemented authentication support, application roles, role-based business rules, notification ownership checks, serializer-level restrictions and assignment ownership validation.

Important security behaviours have been tested using different authenticated users.

Further systematic security testing and production hardening remain part of the project's ongoing development.


## 12. Development Challenges, Debugging and Lessons Learned

### 12.1 Introduction

Developing MtaaSmart AI involved more than writing application code. It required understanding how different backend components interact, identifying problems, testing possible solutions and verifying that the application behaved as expected.

The development process involved working with Django, Django REST Framework, PostgreSQL, Docker, authentication, database migrations, application services and API testing.

This section documents important technical decisions, challenges and lessons learned during implementation.

### 12.2 Choosing PostgreSQL Instead of SQLite

One of the early architectural decisions was selecting PostgreSQL as the project's database.

SQLite is useful for lightweight development and simple applications. However, MtaaSmart AI requires several related records, transactional operations and support for multiple users.

PostgreSQL was selected because it provides relational database capabilities, transaction support and advanced database functionality suitable for the application's requirements.

**Lesson learned:** Database selection should be based on the application's data structure and operational requirements rather than choosing a database simply because it is easier to configure.

### 12.3 Running PostgreSQL in Docker

Another important part of the setup was running PostgreSQL inside a Docker container.

The database container was configured as:

- Container name: `mtaasmart-db-v2`
- Image: `postgres:18`
- Database: `mtaasmart_db`
- Host port: `5433`
- Container port: `5432`

Understanding port mapping was important.

The application connects through `localhost:5433`, while PostgreSQL listens on port `5432` inside the container.

**Lesson learned:** Docker port mapping separates the port exposed to the host from the port used by the application inside its container.

### 12.4 Understanding the Custom User Model

The project uses a custom user model in the `accounts` application.

The Django setting is:

`AUTH_USER_MODEL = 'accounts.User'`

This was important because MtaaSmart AI requires application-specific roles such as CITIZEN, ADMIN and FIELD_STAFF.

Using a custom user model provides a central place to manage application-specific user information and role definitions.

**Lesson learned:** Custom user models should be planned early in a Django project because many other models and authentication components depend on the configured user model.

### 12.5 Separating Business Logic into Services

As the backend grew, it became important to keep business rules separate from HTTP request handling.

The project uses reusable services such as:

- `submit_complaint()`
- `change_complaint_status()`
- `create_assignment()`
- `create_notification()`

This structure makes it easier to understand where particular operations are performed.

For example, notification creation is handled by one shared service rather than repeating the same database creation logic in the complaint, assignment and notification applications.

**Lesson learned:** Separating business logic from API views improves code organisation, reuse and maintainability.

### 12.6 Managing Complaint Status Transitions

The complaint lifecycle required careful validation.

A complaint should not move randomly between statuses. Each transition must follow the application's business rules.

The project therefore uses an allowed-transition structure and a dedicated status management service.

The service also checks the user's role before accepting a transition.

**Lesson learned:** Defining business rules explicitly makes it easier to prevent invalid operations and test application behaviour.

### 12.7 Handling Concurrent Database Operations

Assignment creation and complaint status changes can involve multiple related database operations.

To help protect these operations, the project uses:

- `transaction.atomic`
- `select_for_update()`

These mechanisms help prevent partially completed workflows and conflicting modifications to the same complaint record.

**Lesson learned:** Database consistency is important whenever one business operation affects multiple related records.

### 12.8 Managing Notification Type Changes

During notification development, the `COMPLAINT_REJECTED` notification type was added to the model choices.

The model was updated, and Django generated the migration:

`0002_alter_notification_notification_type`

The migration was applied successfully.

The migration history was checked to confirm that both the initial notification migration and the updated notification type migration had been applied.

**Lesson learned:** Changes to Django models must be reflected in the database schema through migrations where required.

### 12.9 Testing API Requests with the Correct Host Configuration

During API testing, requests made through Django REST Framework's `APIClient` used the `testserver` host.

To support these test requests, the project used:

`override_settings(ALLOWED_HOSTS=['testserver'])`

around the relevant requests.

This allowed the test client to use its test host without permanently changing the project's normal host configuration.

**Lesson learned:** Automated and shell-based API tests run in a specific environment. Understanding that environment helps distinguish testing configuration issues from actual application problems.

### 12.10 Investigating an Incorrect Notification Access Attempt

One of the important security tests involved attempting to mark a notification belonging to another user as read.

The citizen was authenticated, but the notification belonged to a field staff member.

The backend returned HTTP 404.

This was the expected result because the view retrieves notifications using both the notification ID and the authenticated user's identity.

The test demonstrated that the application protects notification ownership.

**Lesson learned:** Testing with different user accounts is necessary to verify that access restrictions work in practice.

### 12.11 Verifying Results Instead of Assuming Success

Throughout development, operations were followed by verification.

For example:

- Database records were inspected after service operations.
- Complaint statuses were checked after transitions.
- Assignment records were inspected after assignment creation.
- Notification recipients and types were checked.
- Read status was verified after API updates.
- Unread counts were checked before and after marking notifications as read.
- Django system checks were executed to identify configuration and model issues.

The latest recorded system check returned:

`System check identified no issues (0 silenced).`

**Lesson learned:** A command completing without an obvious error does not always prove that the intended behaviour occurred. Results should be inspected and verified.

### 12.12 Using Django Shell for Backend Investigation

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

The shell was particularly useful when debugging application behaviour before testing the corresponding API functionality.

**Lesson learned:** Understanding how to inspect application data directly is an important backend development skill.

### 12.13 Overall Development Lessons

The development process provided several important lessons:

1. **Plan the data model carefully:** Relationships between users, complaints, departments, assignments and notifications affect the whole application.
2. **Understand the framework:** Knowing how Django models, views, serializers, services and migrations work makes debugging easier.
3. **Use transactions appropriately:** Multi-step business operations require attention to database consistency.
4. **Enforce permissions in the backend:** Frontend restrictions alone are not sufficient.
5. **Test different user roles:** A successful operation for an administrator does not prove that the same operation is safe for a citizen or field staff member.
6. **Verify database changes:** Inspecting the resulting records helps confirm that operations worked correctly.
7. **Document decisions:** Recording why a technology or implementation approach was selected makes the project easier to maintain and explain.

### 12.14 Conclusion

The challenges encountered during development helped build a stronger understanding of backend engineering.

The project provided practical experience with database design, Docker, Django application architecture, service-layer development, API security, role-based permissions, transactions, migrations and backend testing.

Rather than treating debugging as simply fixing errors, the development process used investigation and verification to understand why the application behaved in a particular way and how to improve it.



## 13. Testing Strategy, Verification and Results

### 13.1 Introduction

Testing is an important part of MtaaSmart AI development.

The purpose of testing is to confirm that individual components work correctly, that different modules communicate as expected, and that users cannot perform operations outside their permissions.

Testing has been carried out throughout backend development rather than being postponed until the end.

The project has used Django's application shell, Django REST Framework's APIClient, database inspection and Django system checks to verify functionality.

### 13.2 Testing Environment

The backend testing environment includes:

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
| Backend investigation | Django application shell |

Testing was performed against the development database and application configuration.

### 13.3 Testing Methods

The project has used several complementary testing approaches.

**A. Django Application Shell**

The Django shell was used to inspect application records and execute backend services.

Examples include retrieving users, checking complaint statuses, inspecting assignments and verifying notification records.

**B. API Testing**

Django REST Framework's `APIClient` was used to simulate authenticated HTTP requests.

This made it possible to test endpoints using different application users.

**C. Database Verification**

After important operations, database records were inspected to confirm that the expected changes had been saved.

**D. Django System Checks**

The command:

`python manage.py check`

was used to identify Django configuration and application system-check issues.

### 13.4 User and Role Verification

The project uses three application roles:

- CITIZEN
- ADMIN
- FIELD_STAFF

Test accounts were created for the different roles:

| Username | Application Role |
|---|---|
| Mary | ADMIN |
| test_citizen | CITIZEN |
| test_field_staff | FIELD_STAFF |
| test_field_staff_2 | FIELD_STAFF |

These accounts were used to test operations under different user identities.

Testing with different roles is important because an operation that is permitted for an administrator may be restricted for a citizen or field staff member.

### 13.5 Complaint Lifecycle Testing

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

### 13.6 Assignment Testing

Assignment testing focused on the conditions required before an assignment can be created.

The implementation includes validation of:

- Administrator permissions.
- Field staff roles.
- Complaint status.
- Active department status.
- Category-to-department matching.

The testing process also verified the relationship between assignment creation and complaint status updates.

Assignment completion was verified when complaint ID 5 reached the `CLOSED` status. Its associated assignment was recorded as `COMPLETED`.

### 13.7 Notification Lifecycle Testing

Notification testing was one of the most detailed verification exercises completed.

The test complaint was:

| Property | Value |
|---|---|
| Complaint ID | 5 |
| Title | Broken public water tap |
| Category | OTHER |
| Location | Test Community, Nairobi |
| Citizen | test_citizen |

The complaint generated ten notifications during its lifecycle.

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

The test confirmed that notification creation was integrated with the complaint lifecycle and assignment workflow.

### 13.8 Notification API Testing

The notification API was tested using authenticated requests.

The following results were verified:

| Test | Expected Result | Actual Result |
|---|---|---|
| Retrieve citizen notifications | Successful response | HTTP 200 |
| Retrieve unread notification count | Successful response | HTTP 200 |
| Mark owned notification as read | Read status becomes True | HTTP 200 |
| Attempt to mark another user's notification as read | Access denied | HTTP 404 |

The notification list returned 11 records for the citizen during the test.

The initial unread count was 10.

After one notification was marked as read, the unread count decreased to 9.

This confirmed that the unread count reflected the read status of the user's notifications.

### 13.9 Cross-User Access Testing

A separate security test checked whether a citizen could mark a notification belonging to a field staff member as read.

The test authenticated as the citizen and attempted to access the field staff member's notification.

The endpoint returned:

`404 Not Found`

The notification remained protected by its recipient ownership restriction.

This test was important because it verified that users could not modify notification records simply by supplying another notification's ID.

### 13.10 Database and Migration Verification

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

### 13.11 Django System Check

The project repeatedly executed:

`python manage.py check`

The latest recorded result was:

`System check identified no issues (0 silenced).`

This indicates that Django did not report any system-check problems in the configuration and applications at that point.

A successful system check is useful, but it does not replace functional, security or integration testing.

### 13.12 Testing Summary

The following table summarises the verified implementation and testing progress.

| Component | Verification |
|---|---|
| PostgreSQL connection | Successful |
| Django application system checks | No issues reported |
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

### 13.13 Further Testing Required

Although substantial backend testing has been completed, the project still requires broader testing before it can be considered fully complete.

Further work should include:

- Automated unit tests for individual service functions.
- Automated integration tests covering complete complaint workflows.
- Systematic positive and negative permission tests for every role.
- Additional tests for invalid complaint transitions.
- Additional assignment validation tests.
- API validation tests for missing or invalid input.
- Frontend-to-backend integration tests.
- File upload validation tests.
- AI feature testing once those features are implemented.
- Performance and concurrency testing.
- Production deployment and security testing.

These items represent further testing work, not functionality that has already been verified.

### 13.14 Conclusion

Testing has played an important role in developing MtaaSmart AI.

The use of Django's shell, APIClient, database inspection and system checks has helped verify important backend operations.

The notification lifecycle and cross-user access tests provided particularly useful evidence that the different backend components work together and enforce ownership restrictions.

The next stage is to expand automated test coverage and verify the complete application as additional frontend and AI functionality is developed.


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


## 15. Development Evidence and Screenshot Organisation

### 15.1 Purpose of Development Evidence

Development evidence helps demonstrate that the features described in this documentation were implemented and tested during the development process.

Screenshots can support the written explanations by showing application configurations, database records, API responses, and successful test results.

Although screenshots are useful, the technical documentation can still explain the development process and test outcomes without them. Any evidence included should represent actual project work.

### 15.2 Recommended Evidence Categories

The following screenshots would provide useful evidence of the MtaaSmart AI backend implementation:

| Evidence category | What it should demonstrate |
|---|---|
| Project structure | Main project folders and Django applications |
| Development environment | Python environment and installed dependencies |
| Database configuration | PostgreSQL running through Docker |
| Django verification | Successful `python manage.py check` |
| User management | Custom user roles and test accounts |
| Department management | Configured departments and categories |
| Complaint management | Complaint records and lifecycle transitions |
| Assignment management | Assignment creation and assignment status |
| Notification system | Generated notifications for citizens and field staff |
| Notification API | API responses for listing and unread notification counts |
| Access control | Another user receiving a 404 when attempting to access a notification they do not own |
| Database migrations | Successfully applied migrations |

### 15.3 Suggested Screenshot Naming Convention

If screenshots are captured, descriptive filenames will make them easier to organise and reference.

Suggested filenames include:

- `01-project-structure.png`
- `02-development-environment.png`
- `03-postgresql-docker-container.png`
- `04-django-system-check.png`
- `05-user-roles.png`
- `06-department-configuration.png`
- `07-complaint-lifecycle.png`
- `08-assignment-management.png`
- `09-notification-records.png`
- `10-notification-api-response.png`
- `11-notification-access-control.png`
- `12-database-migrations.png`

These are proposed names only. They should be used only for screenshots that are actually captured.

### 15.4 Recommended Evidence Organisation

Screenshots can be stored in a dedicated evidence folder inside the project's documentation directory.

An illustrative structure would be:

```text
MtaaSmart-AI/
│
├── backend/
│
└── docs/
    ├── MtaaSmart_AI_Comprehensive_Technical_Documentation.md
    │
    └── screenshots/
        ├── 01-project-structure.png
        ├── 02-development-environment.png
        ├── 03-postgresql-docker-container.png
        └── ...
```

This structure is a recommendation and does not imply that the screenshots folder has already been created.

### 15.5 Evidence Integrity

Only genuine screenshots and test results from the project should be included.

Evidence should:
- Show the actual development environment or application.
- Be relevant to the feature being explained.
- Avoid exposing database passwords, secret keys, access tokens, or other credentials.
- Be clear enough to read.
- Support the written explanation rather than replace it.

### 15.6 Current Evidence Status

The backend implementation and several important behaviours have been verified through Django checks, database queries, Django shell testing, and API testing.

The written test results are documented in Section 13. A complete screenshot collection has not yet been confirmed.

Screenshots can therefore be captured and organised as a separate documentation improvement after the main technical documentation has been completed.

## 16. Overall Project Status and Remaining Work

### 16.1 Current Project Status

MtaaSmart AI has progressed from its initial backend implementation into an integrated web application with citizen, administrator and field staff interfaces.

The application supports the reporting and management of community complaints, department management, staff assignments, complaint status tracking, notifications, AI-assisted analysis and administrative reporting.

The backend is built using Django and Django REST Framework, while the frontend uses React and JavaScript. PostgreSQL provides relational database storage, with Docker used during local database development.

The project has been pushed to GitHub and submitted through the eMobilis Projects platform. Further development and improvements will continue beyond the initial submission.

### 16.2 Implemented Application Features

The following components have been implemented:

| Component | Implementation status |
|---|---|
| Django backend and REST APIs | Implemented |
| React frontend | Implemented |
| PostgreSQL database integration | Implemented |
| Docker database configuration | Configured |
| Custom user model | Implemented |
| User roles: CITIZEN, ADMIN and FIELD_STAFF | Implemented |
| Role-based access control | Implemented |
| Department management | Implemented |
| Complaint submission and categorisation | Implemented |
| Complaint status lifecycle and history | Implemented |
| Assignment management | Implemented |
| Field staff task management | Implemented |
| Notification system | Implemented |
| Citizen complaint tracking | Implemented |
| Complaint image upload interface | Implemented |
| AI text classification | Implemented |
| AI image recognition | Implemented |
| Duplicate complaint detection | Implemented |
| Department recommendations | Implemented |
| Administrative reports and analytics | Implemented |
| CSV report export | Implemented |
| JWT authentication | Implemented |
| Automated backend tests | Implemented and executed |

### 16.3 Verified Testing Results

Testing was carried out during development to verify important application behaviours.

The following results were achieved:

1. PostgreSQL database connectivity was verified.
2. Django system checks completed without errors.
3. The backend test suite completed successfully with **102 tests passing**.
4. Assignment-specific tests completed successfully after workflow corrections.
5. Complaint submission, status transitions and assignment workflows were tested.
6. Role-based access and notification ownership protections were tested.
7. Frontend production builds completed successfully.
8. Citizen, administrator and field staff interfaces were integrated with backend functionality.
9. AI-assisted complaint analysis and duplicate detection were exercised during development.

These results provide evidence that important application components are functioning. Additional end-to-end testing, production testing and performance evaluation remain necessary.

### 16.4 Implemented AI Capabilities

Artificial intelligence is integrated into MtaaSmart AI to assist with complaint analysis and management.

The implemented capabilities include:

**1. AI Complaint Classification**

Analyses complaint descriptions and suggests relevant complaint categories.

**2. Image Recognition**

Uses a computer vision model to analyse uploaded complaint images and suggest relevant categories.

**3. Duplicate Complaint Detection**

Uses text similarity and geographical proximity to identify potentially related complaints.

**4. Department Recommendations**

Supports administrators by suggesting appropriate departments for reported problems.

AI outputs are intended to support decision-making. Administrators remain responsible for reviewing complaints and making management decisions.

The following advanced AI capabilities remain future development:

- Conversational AI chatbot for citizen assistance.
- Predictive analytics for identifying recurring community problems.
- Expanded model evaluation using additional real-world complaint data.

### 16.5 Remaining Development Work

Although the main application features have been implemented, several areas require further improvement or verification.

| Area | Remaining work |
|---|---|
| AI development | Improve model evaluation and expand training and test data |
| Chatbot | Develop a conversational citizen support assistant |
| Predictive analytics | Explore historical complaint patterns and hotspots |
| Security | Conduct further security reviews and strengthen production configuration |
| Deployment | Deploy the application to a suitable production environment |
| Performance | Improve frontend loading and application scalability |
| End-to-end testing | Expand testing across complete user workflows |
| Documentation evidence | Organise genuine application screenshots and supporting evidence |
| User experience | Continue improving navigation, feedback and accessibility |
| Monitoring | Introduce production logging, monitoring and backup procedures |

### 16.6 Current Development Assessment

MtaaSmart AI has developed into a functional AI-assisted community complaint reporting and management application.

Its major components include the Django REST API, PostgreSQL database, React frontend, role-based user interfaces, complaint and assignment workflows, notification functionality, AI-assisted analysis and administrative reporting.

The successful execution of 102 backend tests provides important verification of the implemented backend functionality.

The project has also been pushed to GitHub and submitted through the eMobilis Projects platform.

However, local development and successful tests do not automatically establish production readiness. Security hardening, deployment, monitoring, broader end-to-end testing and continued AI evaluation remain important areas of work.

### 16.7 Next Development Priorities

The next development priorities are:

1. Review and improve the existing application based on testing and practical use.
2. Organise genuine screenshots and supporting technical evidence.
3. Improve technical documentation and the GitHub repository presentation.
4. Conduct further security and end-to-end testing.
5. Evaluate AI classification and image recognition performance.
6. Improve application performance and user experience.
7. Explore chatbot and predictive analytics capabilities.
8. Prepare production deployment, monitoring and backup procedures.

These priorities will guide the continued development of MtaaSmart AI beyond its initial project submission.

## 17. Conclusion and Future Development

### 17.1 Project Conclusion

MtaaSmart AI was developed to address the challenges associated with reporting, tracking and resolving community problems.

The project aims to provide a centralised platform through which citizens can report local issues while administrators and field staff manage the process of reviewing, assigning and resolving complaints.

During the development process, the backend was built using Django and Django REST Framework, with PostgreSQL providing relational database storage.

A custom user model was introduced to support three main application roles: CITIZEN, ADMIN and FIELD_STAFF.

The backend was organised into separate Django applications to manage accounts, departments, complaints, assignments and notifications.

One of the most important implementation areas was the complaint lifecycle. Instead of allowing unrestricted status changes, the system uses defined transitions and role-based authorisation rules.

The assignment workflow also incorporates validation to ensure that complaints are assigned to appropriate departments and authorised field staff.

The notification system provides a way to communicate important complaint updates to citizens and assigned field staff. Its API endpoints also enforce notification ownership, preventing users from accessing other users' private notifications.

Testing these features provided practical experience in database relationships, Django models, serializers, API views, authentication, permissions, database transactions, migrations and debugging.

### 17.2 Technical Knowledge and Skills Gained

The development of MtaaSmart AI provided practical experience in:

- Python programming and Django development.
- Django REST Framework and API design.
- PostgreSQL database management.
- Docker-based database configuration.
- Custom user models and role-based access control.
- Database relationships and migrations.
- Service-layer architecture and reusable business logic.
- Database transactions and concurrency control.
- JWT authentication and API security.
- API testing and debugging.
- Technical documentation and software development organisation.

The project also reinforced the importance of understanding why particular technical decisions are made rather than simply following commands or copying code.

### 17.3 Future Development

MtaaSmart AI has progressed beyond its initial backend implementation. The project now includes integrated citizen, administrator and field staff interfaces, together with AI-assisted complaint analysis and reporting capabilities.

The implemented AI features include:

1. **AI complaint classification:** Analyses complaint descriptions and suggests relevant complaint categories.
2. **Image recognition:** Uses a vision model to analyse uploaded complaint images and suggest relevant categories.
3. **Duplicate complaint detection:** Identifies potentially similar complaints using text similarity and geographical proximity.
4. **Department recommendations:** Supports the process of directing complaints to appropriate departments.
5. **AI-assisted reporting:** Works alongside the reporting dashboard to support the analysis of complaint information.

The application also provides complaint submission and tracking, assignment management, field staff task updates, notifications, complaint history and administrative reports.

Further development will focus on:

1. **AI chatbot:** Introduce a conversational assistant to help citizens report problems and understand complaint progress.
2. **Predictive analytics:** Analyse historical complaint data to identify recurring community problems and potential hotspots.
3. **AI model evaluation:** Improve model performance and evaluate classification and image recognition results using additional real-world data.
4. **Production deployment:** Configure secure hosting, production database management and reliable application deployment.
5. **Security improvements:** Conduct further security reviews, strengthen configuration and validate access controls.
6. **Performance and scalability:** Improve application performance and prepare the platform to support more users and complaint records.
7. **End-to-end testing:** Expand testing across the citizen, administrator and field staff workflows.

These improvements will be implemented progressively as the project continues to develop.

### 17.4 Final Reflection

MtaaSmart AI represents a practical application of software engineering and artificial intelligence to a real-world community challenge.

The development journey involved designing a structured backend, implementing database relationships, developing REST APIs, integrating a React frontend and introducing AI-assisted functionality.

It also involved solving practical challenges related to authentication, role-based permissions, complaint status transitions, assignment validation, database transactions, frontend integration and AI model execution.

Testing played an important role in improving the reliability of the application. The backend test suite successfully completed 102 tests, providing verification of important application behaviours.

The project provided practical experience in Python, Django, Django REST Framework, React, JavaScript, PostgreSQL, Docker, machine learning, API integration, debugging and technical documentation.

Beyond the technical skills gained, MtaaSmart AI demonstrates how technology can help improve communication between citizens and service providers, strengthen accountability and support more organised responses to community problems.

Although further improvements and production deployment remain necessary, the project has developed into a working AI-assisted community complaint reporting and management application.

The long-term goal is to make community problem reporting more accessible, improve the monitoring of public service concerns and support more efficient resolution of issues affecting local communities.