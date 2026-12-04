import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "add" | "edit" | "details"
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState("");

  // Read: Manual fetch triggered by "Load Students" button
  const handleLoadStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(data);
      setHasLoaded(true);
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to JSON Server. Make sure it is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  // Switch to Add Form
  const handleAddClick = () => {
    setError("");
    setSelectedStudent(null);
    setMode("add");
  };

  // Switch to Edit Form
  const handleEditClick = (student) => {
    setError("");
    setSelectedStudent(student);
    setMode("edit");
  };

  // Switch to Details Screen
  const handleViewDetailsClick = (student) => {
    setError("");
    setSelectedStudent(student);
    setMode("details");
  };

  // Create or Update: Triggered on form submission
  const handleFormSubmit = async (studentData) => {
    setLoading(true);
    setError("");
    try {
      if (mode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, {
          ...studentData,
          id: selectedStudent.id,
        });
        alert("Student updated successfully! Click 'Load Students' to refresh the list.");
      } else {
        await addStudent(studentData);
        alert("Student added successfully! Click 'Load Students' to refresh the list.");
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (err) {
      setError(err.message || "Failed to save student record.");
    } finally {
      setLoading(false);
    }
  };

  // Delete: Triggered on Delete button click
  const handleDeleteClick = async (id) => {
    setLoading(true);
    setError("");
    try {
      await deleteStudent(id);
      alert("Student deleted successfully! Click 'Load Students' to refresh the list.");
    } catch (err) {
      setError(err.message || "Failed to delete student record.");
    } finally {
      setLoading(false);
    }
  };

  // Return to List Screen
  const handleBackToList = () => {
    setError("");
    setSelectedStudent(null);
    setMode("list");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Result Management System</h1>
        <p>Manage student Name, Section, Marks, and Grade with React &amp; JSON Server</p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="close-error-btn"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            &times;
          </button>
        </div>
      )}

      <main>
        {mode === "list" && (
          <StudentList
            students={students}
            loading={loading}
            hasLoaded={hasLoaded}
            onLoadStudents={handleLoadStudents}
            onAddStudent={handleAddClick}
            onEditStudent={handleEditClick}
            onDeleteStudent={handleDeleteClick}
            onViewDetails={handleViewDetailsClick}
          />
        )}

        {(mode === "add" || mode === "edit") && (
          <StudentForm
            key={selectedStudent ? selectedStudent.id : "new"}
            mode={mode}
            student={selectedStudent}
            loading={loading}
            onSubmit={handleFormSubmit}
            onCancel={handleBackToList}
          />
        )}

        {mode === "details" && (
          <StudentDetails student={selectedStudent} onBack={handleBackToList} />
        )}
      </main>
    </div>
  );
}

export default App;
