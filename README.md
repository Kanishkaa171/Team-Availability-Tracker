# Team Availability Tracker

A web-based team management dashboard designed to simplify team availability tracking. It provides a centralized interface to monitor team members, check their current availability, and manage status updates efficiently.

## Overview

The **Team Availability Tracker** is a full-stack web application built using Flask, JavaScript, and SQLite. It allows users to view team members, search and filter the directory, and update availability statuses through an interactive dashboard.

The application uses a REST API to communicate between the frontend and backend, while SQLite provides persistent data storage.

## Key Features

- **Interactive Dashboard:** Displays an overview of team availability with dynamic statistics.
- **Team Directory:** Displays team members with profile pictures, names, and professional roles.
- **Availability Management:** Update individual availability statuses using interactive toggle controls.
- **Live Statistics:** Automatically updates total, available, and busy member counts.
- **Search Functionality:** Find team members by name or role.
- **Status Filtering:** Filter members based on their availability.
- **Persistent Storage:** Stores team information and availability statuses using SQLite.
- **Responsive Interface:** Clean and accessible layout across different screen sizes.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| Database | SQLite |
| API | REST API |
| Development Tools | VS Code, Git, GitHub |

## Project Architecture

The application follows a simple client-server architecture.

1. **Frontend:** HTML, CSS, and JavaScript provide the user interface and handle user interactions.
2. **Backend:** Flask manages application routes, processes API requests, and communicates with the database.
3. **Database:** SQLite stores team member information and availability statuses.

### Application Flow

```text
User Interaction
       |
       v
Frontend (HTML, CSS, JavaScript)
       |
       v
Flask Backend (REST API)
       |
       v
SQLite Database
       |
       v
Updated Data
       |
       v
Dashboard Refresh
```

## Project Structure

```text
Team-Availability-Tracker/
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── images/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.x
- pip
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Team-Availability-Tracker
```

### 3. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. Run the Application

From the project root directory, execute:

```bash
python backend/app.py
```

### 5. Access the Dashboard

Open your browser and visit:

```text
http://127.0.0.1:5000
```

The application initializes its SQLite database and sample team data automatically when the backend starts.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/members` | Retrieves all team members |
| PUT | `/api/members/<id>` | Updates a member's availability |

### Example API Request

Update a team member's availability:

**Endpoint:**
```text
PUT /api/members/1
```

**Request Body:**
```json
{
    "available": false
}
```

**Response:**
```json
{
    "message": "Availability updated successfully!"
}
```

## Database

The application uses SQLite for lightweight and persistent data management.

The `team_members` table contains:

| Field | Description |
|---|---|
| id | Unique member identifier |
| name | Team member's name |
| role | Professional role |
| available | Current availability status |
| image_url | Profile picture path |

## Future Enhancements

- User authentication and role-based access.
- Add, edit, and remove team members.
- Availability scheduling and calendar integration.
- Team activity history.
- Advanced dashboard analytics.

## Author

**Kanishkaa Roy**

B.Tech — Computer Science and Engineering

---
