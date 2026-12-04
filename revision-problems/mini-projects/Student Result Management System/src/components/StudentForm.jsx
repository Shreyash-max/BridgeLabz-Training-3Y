import React, { useState } from "react";

function StudentForm({ mode, student, loading, onSubmit, onCancel }) {
  const isEditMode = mode === "edit" && Boolean(student);

  const [name, setName] = useState(isEditMode ? student.name : "");
  const [section, setSection] = useState(isEditMode ? student.section : "");
  const [marks, setMarks] = useState(isEditMode ? String(student.marks) : "");
  const [grade, setGrade] = useState(isEditMode ? student.grade : "");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Student name is required.";
    } else if (name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

    if (!section.trim()) {
      nextErrors.section = "Section is required (e.g., A, B, C).";
    }

    if (marks === "" || marks === null) {
      nextErrors.marks = "Marks are required.";
    } else {
      const numericMarks = Number(marks);
      if (Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
        nextErrors.marks = "Marks must be a number between 0 and 100.";
      }
    }

    if (!grade.trim()) {
      nextErrors.grade = "Grade is required (e.g., A+, A, B+, B, C, F).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const studentPayload = {
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase(),
    };

    onSubmit(studentPayload);
  };

  return (
    <section className="card form-card">
      <div className="form-header">
        <h2>{isEditMode ? "Edit Student Result" : "Add New Student"}</h2>
        <p className="subtitle">
          {isEditMode
            ? `Updating record for ${student.name} (ID: ${student.id})`
            : "Fill in the student details below and submit to save in JSON Server."}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            type="text"
            className={`input ${errors.name ? "input-error" : ""}`}
            placeholder="Enter student full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-section">Section</label>
          <input
            id="student-section"
            type="text"
            className={`input ${errors.section ? "input-error" : ""}`}
            placeholder="e.g., A, B, C"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            disabled={loading}
          />
          {errors.section && <span className="error-text">{errors.section}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-marks">Marks (0 - 100)</label>
          <input
            id="student-marks"
            type="number"
            min="0"
            max="100"
            className={`input ${errors.marks ? "input-error" : ""}`}
            placeholder="Enter marks out of 100"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            disabled={loading}
          />
          {errors.marks && <span className="error-text">{errors.marks}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-grade">Grade</label>
          <input
            id="student-grade"
            type="text"
            className={`input ${errors.grade ? "input-error" : ""}`}
            placeholder="e.g., A+, A, B+, B, C, F"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            disabled={loading}
          />
          {errors.grade && <span className="error-text">{errors.grade}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading
              ? "Saving..."
              : isEditMode
              ? "Save Changes"
              : "Add Student"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
