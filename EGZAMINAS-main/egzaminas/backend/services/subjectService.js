const subjectRepository = require("../repositories/subjectRepository");
const studentRepository = require("../repositories/studentRepository");
const AppError = require("../utils/AppError");

const getStudentSubjects = async (studentId) => {
  const student = await studentRepository.findById(studentId);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return subjectRepository.findByStudentId(studentId);
};

const createSubject = async (studentId, data) => {
  const student = await studentRepository.findById(studentId);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return subjectRepository.create(studentId, data);
};

const updateSubject = async (id, data) => {
  const subject = await subjectRepository.update(id, data);

  if (!subject) {
    throw new AppError("Subject not found", 404);
  }

  return subject;
};

const deleteSubject = async (id) => {
  const subject = await subjectRepository.remove(id);

  if (!subject) {
    throw new AppError("Subject not found", 404);
  }
};

module.exports = {
  getStudentSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
};