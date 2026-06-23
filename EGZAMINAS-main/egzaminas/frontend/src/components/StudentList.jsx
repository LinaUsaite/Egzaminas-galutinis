import { useState } from "react";
import { getStudentSubjects } from "../api/studentsApi";

export function StudentList({ students, onDelete }) {
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [subjects, setSubjects] = useState([]);

  async function handleViewSubjects(studentId) {
    const data = await getStudentSubjects(studentId);
    setSelectedStudentId(studentId);
    setSubjects(data);
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-slate-200">
            <th className="p-3">ID</th>
            <th className="p-3">First name</th>
            <th className="p-3">Last name</th>
            <th className="p-3">Course</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr className="border-b" key={student.id}>
              <td className="p-3">{student.id}</td>
              <td className="p-3">{student.first_name}</td>
              <td className="p-3">{student.last_name}</td>
              <td className="p-3">{student.course}</td>
              <td className="flex gap-2 p-3">
                <button
                  className="rounded bg-blue-600 px-3 py-1 text-white"
                  onClick={() => handleViewSubjects(student.id)}
                >
                  View Subjects
                </button>

                <button
                  className="rounded bg-red-600 px-3 py-1 text-white"
                  onClick={() => onDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedStudentId && (
        <div className="mt-6 rounded border bg-slate-50 p-4">
          <h2 className="mb-3 text-xl font-semibold">
            Subjects for student #{selectedStudentId}
          </h2>

          {subjects.length === 0 ? (
            <p>No subjects found.</p>
          ) : (
            <ul className="space-y-2">
              {subjects.map((subject) => (
                <li key={subject.id} className="rounded bg-white p-3 shadow-sm">
                  {subject.name} — {subject.credits} credits
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}