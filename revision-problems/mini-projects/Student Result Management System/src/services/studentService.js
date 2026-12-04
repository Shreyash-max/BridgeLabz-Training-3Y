const API_URL = "http://localhost:5000/students";

/**
 * Fetch all students from JSON Server (GET).
 */
export async function getStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch students (status ${response.status}).`);
  }
  return response.json();
}

/**
 * Add a new student record to JSON Server (POST).
 */
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error(`Failed to add student (status ${response.status}).`);
  }
  return response.json();
}

/**
 * Update an existing student record in JSON Server (PUT).
 */
export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error(`Failed to update student (status ${response.status}).`);
  }
  return response.json();
}

/**
 * Delete a student record from JSON Server (DELETE).
 */
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Failed to delete student (status ${response.status}).`);
  }
  return true;
}
