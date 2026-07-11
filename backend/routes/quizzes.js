const express = require('express');
const router = express.Router();
const quizzesController = require('../controllers/quizzesController');
const { validateQuiz } = require('../middleware/validation');

router.get('/:courseId', quizzesController.getQuizzesByCourse);
router.post('/', validateQuiz, quizzesController.createQuiz);
router.post('/:id/submit', quizzesController.submitQuizAnswer);

module.exports = router;
