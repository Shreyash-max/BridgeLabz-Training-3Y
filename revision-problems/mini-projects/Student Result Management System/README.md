# Student Result Management System

A React CRUD mini-project for managing student results (**Name, Section, Marks, Grade**) using **React components**, **`useState` only** (no `useEffect`), **Fetch API**, and **JSON Server**.

---

## Folder Structure

```text
Student Result Management System/
├── db.json                        # JSON Server database (stores students)
├── public/
│   └── index.html                 # Static HTML template
├── src/
│   ├── components/
│   │   ├── StudentList.jsx        # Displays students table + Load, Add, View Details, Edit, Delete
│   │   ├── StudentForm.jsx        # Add & Edit student form (uses only useState)
│   │   └── StudentDetails.jsx     # Read-only student result details view
│   ├── services/
│   │   └── studentService.js      # Fetch API CRUD calls (GET, POST, PUT, DELETE)
│   ├── App.jsx                    # Main state & view switching (list / add / edit / details)
│   ├── App.css                    # Application styling
│   └── index.js                   # React entry point
└── package.json                   # Dependencies and scripts
```

---

## Features

- **Manual Data Loading (No `useEffect`)**: Click **Load Students** to fetch all records from JSON Server (`GET /students`).
- **Add Student**: Click **+ Add Student**, fill in Name, Section, Marks, and Grade, and submit (`POST /students`), then receive an alert and click **Load Students** to refresh.
- **Edit Student**: Click **Edit** on any row, modify fields in `StudentForm`, and submit (`PUT /students/:id`), then receive an alert and click **Load Students** to refresh.
- **Delete Student**: Click **Delete** on any row (`DELETE /students/:id`), then receive an alert and click **Load Students** to refresh.
- **View Details**: Click **View Details** to open a read-only summary of the student's result.
- **Extras Included**: Search & section filter, column sorting, pagination, form validation, loading indicators, and error alerts.

---

## How to Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start JSON Server (Port 5000)**
   ```bash
   npm run server
   ```
   *(Runs `json-server --watch db.json --port 5000`)*

3. **Start the React App (in a second terminal)**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser and click **Load Students**.
