# Mini Scheduling System

A full-stack application for managing employee shift assignments. Built with **Flask** (Backend) and **React + Vite** (Frontend) as part of a technical assessment.

## 📋 Features

*   **View Rosters**: See all employees and available jobs.
*   **Smart Scheduling**: Assign employees to jobs with automatic conflict detection.
*   **Validation Rules**:
    *   ✅ Prevents assigning unavailable employees.
    *   ✅ Prevents double-booking (an employee cannot be in two places at once).
    *   ✅ Prevents time slot overlaps.
*   **Persistent Storage**: Data is saved to local JSON files (`backend/src/data/`).
*   **Responsive UI**: Clean interface built with Tailwind CSS.

---

## 🛠️ Tech Stack

### Backend
*   **Python 3.x**
*   **Flask**: Web framework.
*   **Flask-Smorest**: API documentation and structure.
*   **Marshmallow**: Schema validation and serialization.

### Frontend
*   **React (TypeScript)**: UI Library.
*   **Vite**: Build tool for fast development.
*   **Tailwind CSS**: Utility-first styling.
*   **Axios**: HTTP client for API requests.

---

## 🚀 Setup & Installation

### Prerequisites
*   Node.js (v16+)
*   Python (v3.8+)

### 1. Backend Setup (Flask)

1.  Navigate to the backend folder:
    ```
    cd backend
    ```

2.  Create and activate a virtual environment:
    *   **Mac/Linux:**
        ```
        python -m venv venv
        source venv/bin/activate
        ```
    *   **Windows:**
        ```
        python -m venv venv
        venv\Scripts\activate
        ```

3.  Install dependencies from `requirements.txt`:
    ```
    pip install -r requirements.txt
    ```

4.  Run the server:
    ```
    python src/app.py
    ```
    *   The API will start at `http://127.0.0.1:5000`
    *   Swagger UI (Docs) available at: `http://127.0.0.1:5000/swagger-ui`

### 2. Frontend Setup (React)

1.  Open a new terminal and navigate to the frontend folder:
    ```
    cd frontend
    ```

2.  Install dependencies:
    ```
    npm install
    ```

3.  Start the development server:
    ```
    npm run dev
    ```
    *   The UI will launch at `http://localhost:5173`

---

## 📂 Project Structure

This project follows a strict **Separation of Concerns**:

```
/
├── backend/
│   ├── src/
│   │   ├── data/             # JSON storage
│   │   ├── lib/
│   │   │   └── schemas.py    # Marshmallow schemas
│   │   ├── routes/           # Blueprints
│   │   │   ├── reference.py
│   │   │   └── schedule.py
│   │   ├── store.py          # Logic
│   │   └── app.py            # Entry point
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── components/       # UI Components
    │   ├── hooks/            # Custom hooks
    │   ├── lib/              # Shared libraries
    │   │   ├── api.ts        # API functions
    │   │   └── types.ts      # Interfaces
    │   └── App.tsx           # Main component

```

---

## 📝 Usage Guide

1.  **Dashboard**: The homepage loads current employees, jobs, and the active schedule.
2.  **Assigning a Shift**:
    *   Select an employee from the dropdown (Unavailable employees are also shown in the list).
    *   Select a job.
    *   Click **Assign**.
    *   *Note: If the assignment violates a rule (overlap/availability), an error message will appear.*
3.  **Deleting a Shift**:
    *   Locate the assignment in the "Current Schedule" table.
    *   Click **Delete** to remove it permanently.

---

## 🧪 Logic & Assumptions

### Conflict Detection
The backend implements strict overlap checking. Two time ranges (A and B) overlap if:
`StartA < EndB` AND `StartB < EndA`


### Assumptions
1.  All times are treated in the local server timezone.
2.  Shift times are simple strings ("08:00") and do not cross midnight for this specific assessment scope.
3.  The `schedule.json` file is the source of truth for assignments.

---

## 📬 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/employees` | List all employees and availability status |
| `GET` | `/jobs` | List all job definitions and time windows |
| `GET` | `/schedule` | Get all active assignments with details |
| `POST` | `/assign` | Create a new assignment (Validates overlaps) |
| `DELETE` | `/assign/<id>` | Remove an assignment by ID |