const { z } = require("zod");

const studentBody = {
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  course: z.string().trim().min(1, "Course is required"),
};

const createStudentSchema = z.object({
  body: z.object(studentBody),
});

const updateStudentSchema = z.object({
  params: z.object({
    id: z.coerce
      .number({ error: "Id must be a positive integer" })
      .int("Id must be an integer")
      .positive("Id must be a positive integer"),
  }),
  body: z.object(studentBody),
});

module.exports = {
  createStudentSchema,
  updateStudentSchema,
};