const { z } = require("zod");

const subjectBody = {
  name: z.string().trim().min(1, "Subject name is required"),
  credits: z.coerce
    .number()
    .int("Credits must be an integer")
    .positive("Credits must be positive"),
};

const createSubjectSchema = z.object({
  params: z.object({
    studentId: z.coerce.number().int().positive(),
  }),
  body: z.object(subjectBody),
});

const updateSubjectSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: z.object(subjectBody),
});

module.exports = {
  createSubjectSchema,
  updateSubjectSchema,
};

