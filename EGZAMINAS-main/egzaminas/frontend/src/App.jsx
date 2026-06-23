import { useEffect, useState } from "react";
import { StudentForm } from "./components/StudentForm";
import { StudentList } from "./components/StudentList";
import { StudentFilter } from "./components/StudentFilter";
import { createStudent, deleteStudent, getStudents } from "./api/studentsApi";

function App() {
  const [students, setStudents] = useState([]);
  const [course, setCourse] = useState("");

  async function loadStudents() {
    const data = await getStudents(course);
    setStudents(data);
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleCreate(student) {
    await createStudent(student);
    await loadStudents();
  }

  async function handleDelete(id) {
    await deleteStudent(id);
    await loadStudents();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">
          Student Register
        </h1>

        <StudentForm onCreate={handleCreate} />

        <StudentFilter
          course={course}
          setCourse={setCourse}
          onFilter={loadStudents}
        />

        <StudentList students={students} onDelete={handleDelete} />
      </div>
    </main>
  );
}

export default App;