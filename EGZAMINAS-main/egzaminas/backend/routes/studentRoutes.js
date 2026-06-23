const express = require("express");
const studentController = require("../controllers/studentController");
const validate = require("../middleware/validate");
const { idParamsSchema } = require("../schemas/commonSchemas");
const {
  createStudentSchema,
  updateStudentSchema,
} = require("../schemas/studentSchema");

const router = express.Router();

router
  .route("/")
  .get(studentController.getAllStudents)
  .post(
    validate(createStudentSchema),
    studentController.createStudent
  );

router
  .route("/:id")
  .get(
    validate(idParamsSchema),
    studentController.getStudent
  )
  .patch(
    validate(updateStudentSchema),
    studentController.updateStudent
  )
  .delete(
    validate(idParamsSchema),
    studentController.deleteStudent
  );

module.exports = router;