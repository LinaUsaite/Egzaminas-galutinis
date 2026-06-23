export function StudentFilter({ course, setCourse, onFilter }) {
  return (
    <div className="mb-6 flex gap-3">
      <input
        className="rounded border p-2"
        placeholder="Filter by course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <button className="rounded bg-blue-600 px-4 py-2 text-white" onClick={onFilter}>
        Filter
      </button>
    </div>
  );
}