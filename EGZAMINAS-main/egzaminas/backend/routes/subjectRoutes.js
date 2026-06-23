const express = require("express");
const subjectController = require("../controllers/subjectController");
const validate = require('../middleware/validate');
const { idParamsSchema } = require("../schemas/commonSchemas");
const {
  createSubjectSchema,
  updateSubjectSchema,
} = require("../schemas/subjectSchema");

const router = express.Router();

router
  .route("/students/:studentId/subjects")
  .get(subjectController.getStudentSubjects)
  .post(validate(createSubjectSchema), subjectController.createSubject);

router
  .route("/subjects/:id")
  .patch(validate(updateSubjectSchema), subjectController.updateSubject)
  .delete(validate(idParamsSchema), subjectController.deleteSubject);

module.exports = router;