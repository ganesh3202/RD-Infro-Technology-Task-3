const db = require('../models/db');

// GET /api/quizzes/:courseId
const getQuizzesByCourse = (req, res, next) => {
  try {
    const quizzes = db.readData('quizzes');
    const courseQuizzes = quizzes.filter(q => q.courseId === req.params.courseId);
    res.status(200).json({ success: true, count: courseQuizzes.length, data: courseQuizzes });
  } catch (error) {
    next(error);
  }
};

// POST /api/quizzes
const createQuiz = (req, res, next) => {
  try {
    const quizzes = db.readData('quizzes');
    const newQuiz = {
      id: `q-${Date.now()}`,
      courseId: req.body.courseId,
      question: req.body.question,
      options: req.body.options,
      answer: parseInt(req.body.answer, 10),
      explanation: req.body.explanation
    };
    quizzes.push(newQuiz);
    db.writeData('quizzes', quizzes);
    res.status(201).json({ success: true, message: 'Quiz question created successfully', data: newQuiz });
  } catch (error) {
    next(error);
  }
};

// POST /api/quizzes/:id/submit
const submitQuizAnswer = (req, res, next) => {
  try {
    const { answer } = req.body; // index of the option selected
    if (answer === undefined) {
      return res.status(400).json({ success: false, message: 'Answer selection is required.' });
    }

    const quizzes = db.readData('quizzes');
    const quiz = quizzes.find(q => q.id === req.params.id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz question not found.' });
    }

    const isCorrect = quiz.answer === parseInt(answer, 10);
    res.status(200).json({
      success: true,
      isCorrect,
      correctAnswer: quiz.answer,
      explanation: quiz.explanation
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getQuizzesByCourse,
  createQuiz,
  submitQuizAnswer
};
