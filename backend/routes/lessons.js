const express = require('express');
const router = express.Router();
const coursesController = require('../controllers/coursesController');
const { validateLesson } = require('../middleware/validation');

// Lesson updates and deletes
router.put('/:id', validateLesson, coursesController.updateLesson);
router.delete('/:id', coursesController.deleteLesson);

module.exports = router;
