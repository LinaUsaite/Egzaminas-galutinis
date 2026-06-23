const sql = require("../db/db");

const findAll = async () => {
  return sql`
    SELECT id, first_name, last_name, course, created_at, updated_at
    FROM students
    ORDER BY created_at DESC
  `;
};

const findById = async (id) => {
  const students = await sql`
    SELECT id, first_name, last_name, course, created_at, updated_at
    FROM students
    WHERE id = ${id}
  `;

  return students[0];
};

const create = async ({ firstName, lastName, course }) => {
  const students = await sql`
    INSERT INTO students (first_name, last_name, course)
    VALUES (${firstName}, ${lastName}, ${course})
    RETURNING id, first_name, last_name, course, created_at, updated_at
  `;

  return students[0];
};

const update = async (id, { firstName, lastName, course }) => {
  const students = await sql`
    UPDATE students
    SET
      first_name = ${firstName},
      last_name = ${lastName},
      course = ${course},
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING id, first_name, last_name, course, created_at, updated_at
  `;

  return students[0];
};

const remove = async (id) => {
  const students = await sql`
    DELETE FROM students
    WHERE id = ${id}
    RETURNING id
  `;

  return students[0];
};

module.exports = {
  create,
  findAll,
  findById,
  remove,
  update,
};
