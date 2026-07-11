const express = require('express');
const router = express.Router();
const coursesController = require('../controllers/coursesController');
const { validateCourse, validateLesson } = require('../middleware/validation');

// Course CRUD routes
router.get('/', coursesController.getAllCourses);
router.get('/:id', coursesController.getCourseById);
router.post('/', validateCourse, coursesController.createCourse);
router.put('/:id', validateCourse, coursesController.updateCourse);
router.delete('/:id', coursesController.deleteCourse);

// Course Lessons routes
router.get('/:id/lessons', coursesController.getLessonsByCourse);
router.post('/:id/lessons', validateLesson, coursesController.addLesson);

module.exports = router;
