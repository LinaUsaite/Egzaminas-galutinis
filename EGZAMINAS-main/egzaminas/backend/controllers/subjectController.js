const subjectService = require("../services/subjectService");

const getStudentSubjects = async (req, res, next) => {
  try {
    const subjects = await subjectService.getStudentSubjects(req.params.studentId);

    res.status(200).json({
      results: subjects.length,
      subjects,
    });
  } catch (err) {
    next(err);
  }
};

const createSubject = async (req, res, next) => {
  try {
    const subject = await subjectService.createSubject(req.params.studentId, req.body);

    res.status(201).json({
      subject,
    });
  } catch (err) {
    next(err);
  }
};

const updateSubject = async (req, res, next) => {
  try {
    const subject = await subjectService.updateSubject(req.params.id, req.body);

    res.status(200).json({
      subject,
    });
  } catch (err) {
    next(err);
  }
};

const deleteSubject = async (req, res, next) => {
  try {
    await subjectService.deleteSubject(req.params.id);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getStudentSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
};