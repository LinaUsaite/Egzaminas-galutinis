const studentService = require("../services/studentService");

const getAllStudents = async (req, res, next) => {
  try {
    const students = await studentService.getAllStudents(req.query);

    res.status(200).json({
      results: students.length,
      students,
    });
  } catch (err) {
    next(err);
  }
};

const getStudent = async (req, res, next) => {
  try {
    const student = await studentService.getStudent(req.params.id);

    res.status(200).json({
      student,
    });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  try {
    const student = await studentService.createStudent(req.body);

    res.status(201).json({
      student,
    });
  } catch (err) {
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const student = await studentService.updateStudent(req.params.id, req.body);

    res.status(200).json({
      student,
    });
  } catch (err) {
    next(err);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    await studentService.deleteStudent(req.params.id);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createStudent,
  deleteStudent,
  getAllStudents,
  getStudent,
  updateStudent,
};
