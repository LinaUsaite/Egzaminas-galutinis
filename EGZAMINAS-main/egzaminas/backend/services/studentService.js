const studentRepository = require("../repositories/studentRepository");
const AppError = require("../utils/AppError");

const getAllStudents = async () => {
  return studentRepository.findAll();
};

const getStudent = async (id) => {
  const student = await studentRepository.findById(id);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return student;
};

const createStudent = async ({ firstName, lastName, course }) => {
  return studentRepository.create({
    firstName,
    lastName,
    course,
  });
};

const updateStudent = async (id, data) => {
  const student = await studentRepository.update(id, data);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return student;
};

const deleteStudent = async (id) => {
  const student = await studentRepository.remove(id);

  if (!student) {
    throw new AppError("Student not found", 404);
  }
};

module.exports = {
  createStudent,
  deleteStudent,
  getAllStudents,
  getStudent,
  updateStudent,
};