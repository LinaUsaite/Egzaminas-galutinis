const sql = require("../db/db");

const findByStudentId = async (studentId) => {
  return sql`
    SELECT id, student_id, name, credits, created_at, updated_at
    FROM subjects
    WHERE student_id = ${studentId}
    ORDER BY created_at DESC
  `;
};

const create = async (studentId, { name, credits }) => {
  const subjects = await sql`
    INSERT INTO subjects (student_id, name, credits)
    VALUES (${studentId}, ${name}, ${credits})
    RETURNING id, student_id, name, credits, created_at, updated_at
  `;

  return subjects[0];
};

const update = async (id, { name, credits }) => {
  const subjects = await sql`
    UPDATE subjects
    SET
      name = ${name},
      credits = ${credits},
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING id, student_id, name, credits, created_at, updated_at
  `;

  return subjects[0];
};

const remove = async (id) => {
  const subjects = await sql`
    DELETE FROM subjects
    WHERE id = ${id}
    RETURNING id
  `;

  return subjects[0];
};

module.exports = {
  findByStudentId,
  create,
  update,
  remove,
};