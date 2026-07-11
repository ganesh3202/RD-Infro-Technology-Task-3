const express = require('express');
const router = express.Router();
const enrollmentsController = require('../controllers/enrollmentsController');

router.post('/', enrollmentsController.enrollInCourse);
router.get('/:studentId', enrollmentsController.getEnrollmentsByStudent);
router.put('/:id/progress', enrollmentsController.updateProgress);

module.exports = router;
