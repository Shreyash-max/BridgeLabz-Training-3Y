import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) {
    return (
      <section className="card details-card">
        <p>No student selected.</p>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back to List
        </button>
      </section>
    );
  }

  const numericMarks = Number(student.marks) || 0;
  const resultStatus = numericMarks >= 40 ? "Passed" : "Needs Improvement";

  return (
    <section className="card details-card">
      <div className="details-header">
        <div>
          <h2>Student Result Details</h2>
          <p className="subtitle">Read-only summary for Student ID #{student.id}</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          &larr; Back to List
        </button>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Student Name</span>
          <span className="detail-value">{student.name}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Section</span>
          <span className="detail-value">Section {student.section}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Marks Obtained</span>
          <span className="detail-value">{student.marks} / 100</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Grade</span>
          <span className="detail-value detail-grade">{student.grade}</span>
        </div>

        <div className="detail-item detail-full">
          <span className="detail-label">Status &amp; Score Progress</span>
          <div className="progress-row">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.max(0, Math.min(100, numericMarks))}%` }}
              />
            </div>
            <span className={numericMarks >= 40 ? "status-pass" : "status-fail"}>
              {resultStatus} ({numericMarks}%)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudentDetails;
