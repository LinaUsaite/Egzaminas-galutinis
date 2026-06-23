const API_URL = "http://localhost:3000/api/v1/students";

export async function getStudents(course = "") {
  const url = course ? `${API_URL}?course=${course}` : API_URL;

  const res = await fetch(url);
  const data = await res.json();

  return data.students || [];
}

export async function createStudent(student) {
  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
}

export async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}

export async function getStudentSubjects(studentId) {
  const res = await fetch(`http://localhost:3000/api/v1/students/${studentId}/subjects`);
  const data = await res.json();

  return data.subjects || [];
}