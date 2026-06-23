import { useState } from "react";

export function StudentForm({ onCreate }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    course: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onCreate(form);
    setForm({ firstName: "", lastName: "", course: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 grid gap-3 md:grid-cols-4">
      <input className="rounded border p-2" name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} />
      <input className="rounded border p-2" name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} />
      <input className="rounded border p-2" name="course" placeholder="Course" value={form.course} onChange={handleChange} />
      <button className="rounded bg-slate-800 px-4 py-2 text-white" type="submit">Add</button>
    </form>
  );
}