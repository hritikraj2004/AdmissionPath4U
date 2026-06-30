# AdmissionPath4U Project

## Overview
This project has a frontend website and a backend API with a SQLite database. The frontend collects inquiries and the backend stores them in the database.

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: SQLite
- Tools: npm, dotenv

## Folder Structure
```
Print/
  admissionpath4u-clone/        # Frontend
    pages/                      # HTML pages
    css/                        # Styles
  admissionpath4u-backend/      # Backend
    src/                        # Express app + routes
    database/                   # SQLite DB file
```

## How to Run

### 1) Start Backend
```powershell
cd C:\Users\hriti\OneDrive\Desktop\Print\admissionpath4u-backend
npm install
npm start
```
Expected output:
```
Server running on port 5000
```

### 2) Start Frontend
Option A (Live Server):
1. Open `admissionpath4u-clone` in VS Code
2. Right‑click `pages/index.html`
3. Click **Open with Live Server**

Option B (Direct):
Open this file in browser:
```
admissionpath4u-clone/pages/index.html
```

## How It Works
1. User opens the frontend website.
2. User fills the inquiry form.
3. Form sends data to backend API.
4. Backend stores data in SQLite (`admissionsetu.db`).

## Database
Path:
```
admissionpath4u-backend/database/admissionsetu.db
```
Tables auto‑created:
- `inquiries`
- `application_status`

## Environment
`.env` used in backend:
```
SQLITE_PATH=C:\Users\hriti\OneDrive\Desktop\Print\admissionpath4u-backend\database\admissionsetu.db
PORT=5000
```

## Notes
- If backend fails with `SQLITE_CANTOPEN`, ensure the database path exists.
- Keep backend running while testing frontend.
