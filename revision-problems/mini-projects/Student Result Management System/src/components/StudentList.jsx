import React, { useState } from "react";

const PAGE_SIZE = 5;

function getGradeBadgeClass(grade) {
  const normalized = String(grade || "").trim().toUpperCase();
  if (normalized === "A+" || normalized === "A") return "badge badge-high";
  if (normalized === "B+" || normalized === "B") return "badge badge-mid";
  if (normalized === "C" || normalized === "D") return "badge badge-low";
  if (normalized === "F") return "badge badge-fail";
  return "badge badge-default";
}

function StudentList({
  students,
  loading,
  hasLoaded,
  onLoadStudents,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onViewDetails,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sectionFilter, setSectionFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const uniqueSections = Array.from(
    new Set(students.map((s) => String(s.section || "").trim().toUpperCase()).filter(Boolean))
  ).sort();

  const filteredStudents = students.filter((student) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !query ||
      String(student.name || "").toLowerCase().includes(query) ||
      String(student.grade || "").toLowerCase().includes(query) ||
      String(student.section || "").toLowerCase().includes(query);

    const matchesSection =
      sectionFilter === "ALL" ||
      String(student.section || "").trim().toUpperCase() === sectionFilter;

    return matchesQuery && matchesSection;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    let comparison = 0;
    if (sortBy === "name") {
      comparison = String(a.name || "").localeCompare(String(b.name || ""));
    } else if (sortBy === "marks") {
      comparison = Number(a.marks) - Number(b.marks);
    } else if (sortBy === "section") {
      comparison = String(a.section || "").localeCompare(String(b.section || ""));
    } else {
      comparison = Number(a.id) - Number(b.id);
    }
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginatedStudents = sortedStudents.slice(startIdx, startIdx + PAGE_SIZE);

  const handleSortChange = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  return (
    <section className="card">
      <div className="list-header">
        <div>
          <h2>Student Records</h2>
          <p className="subtitle">
            Click <strong>Load Students</strong> to fetch records from JSON Server.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLoadStudents}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load Students"}
          </button>
          <button
            type="button"
            className="btn btn-success"
            onClick={onAddStudent}
            disabled={loading}
          >
            + Add Student
          </button>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="text"
          className="input search-input"
          placeholder="Search by name, section, or grade..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="input select-input"
          aria-label="Filter by section"
          value={sectionFilter}
          onChange={(e) => {
            setSectionFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="ALL">All Sections</option>
          {uniqueSections.map((sec) => (
            <option key={sec} value={sec}>
              Section {sec}
            </option>
          ))}
        </select>

        <select
          className="input select-input"
          aria-label="Sort students"
          value={`${sortBy}:${sortOrder}`}
          onChange={(e) => {
            const [field, order] = e.target.value.split(":");
            setSortBy(field);
            setSortOrder(order);
            setCurrentPage(1);
          }}
        >
          <option value="id:asc">Sort: Default (ID Asc)</option>
          <option value="name:asc">Sort: Name (A-Z)</option>
          <option value="name:desc">Sort: Name (Z-A)</option>
          <option value="marks:desc">Sort: Marks (High-Low)</option>
          <option value="marks:asc">Sort: Marks (Low-High)</option>
          <option value="section:asc">Sort: Section (A-Z)</option>
        </select>
      </div>

      {loading && <div className="loading-box">Fetching student data from JSON Server...</div>}

      {!loading && !hasLoaded && students.length === 0 && (
        <div className="empty-state">
          <p>No students loaded yet.</p>
          <p className="muted">
            Click <strong>Load Students</strong> above to load data from <code>db.json</code>.
          </p>
        </div>
      )}

      {!loading && hasLoaded && students.length === 0 && (
        <div className="empty-state">
          <p>No student records found in the database.</p>
          <p className="muted">Click &ldquo;+ Add Student&rdquo; to create the first record.</p>
        </div>
      )}

      {!loading && students.length > 0 && sortedStudents.length === 0 && (
        <div className="empty-state">
          <p>No matching students found for your search/filter.</p>
        </div>
      )}

      {!loading && paginatedStudents.length > 0 && (
        <>
          <div className="table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>
                    <button
                      type="button"
                      className="sort-header-btn"
                      onClick={() => handleSortChange("name")}
                    >
                      Name {sortBy === "name" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      className="sort-header-btn"
                      onClick={() => handleSortChange("section")}
                    >
                      Section {sortBy === "section" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      className="sort-header-btn"
                      onClick={() => handleSortChange("marks")}
                    >
                      Marks {sortBy === "marks" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                    </button>
                  </th>
                  <th>Grade</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td className="student-name">{student.name}</td>
                    <td>Section {student.section}</td>
                    <td>{student.marks} / 100</td>
                    <td>
                      <span className={getGradeBadgeClass(student.grade)}>{student.grade}</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn-info btn-sm"
                          onClick={() => onViewDetails(student)}
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          className="btn btn-warning btn-sm"
                          onClick={() => onEditStudent(student)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => onDeleteStudent(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="muted">
              Showing {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, sortedStudents.length)} of{" "}
              {sortedStudents.length} student(s)
            </span>
            <div className="pagination-controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setCurrentPage(safePage - 1)}
                disabled={safePage <= 1}
              >
                Previous
              </button>
              <span className="page-indicator">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setCurrentPage(safePage + 1)}
                disabled={safePage >= totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default StudentList;
