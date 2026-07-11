const db = require('../models/db');

// POST /api/enrollments
const enrollInCourse = (req, res, next) => {
  try {
    const { studentId, courseId } = req.body;
    if (!studentId || !courseId) {
      return res.status(400).json({ success: false, message: 'studentId and courseId are required.' });
    }

    const courses = db.readData('courses');
    const course = courses.find(c => c.id === courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    const enrollments = db.readData('enrollments');
    const alreadyEnrolled = enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
    if (alreadyEnrolled) {
      return res.status(400).json({ success: false, message: 'Already enrolled in this course.' });
    }

    const newEnrollment = {
      id: `enroll-${Date.now()}`,
      studentId,
      courseId,
      courseTitle: course.title,
      difficulty: course.difficulty,
      completedLessons: [],
      progressPercent: 0,
      enrolledAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };

    enrollments.push(newEnrollment);
    db.writeData('enrollments', enrollments);

    res.status(201).json({ success: true, message: 'Enrolled successfully', data: newEnrollment });
  } catch (error) {
    next(error);
  }
};

// GET /api/enrollments/:studentId
const getEnrollmentsByStudent = (req, res, next) => {
  try {
    const enrollments = db.readData('enrollments');
    const studentEnrollments = enrollments.filter(e => e.studentId === req.params.studentId);
    res.status(200).json({ success: true, count: studentEnrollments.length, data: studentEnrollments });
  } catch (error) {
    next(error);
  }
};

// PUT /api/enrollments/:id/progress
const updateProgress = (req, res, next) => {
  try {
    const { completedLessons } = req.body; // array of lesson IDs
    if (!Array.isArray(completedLessons)) {
      return res.status(400).json({ success: false, message: 'completedLessons must be an array.' });
    }

    const enrollments = db.readData('enrollments');
    const enrollIndex = enrollments.findIndex(e => e.id === req.params.id);
    if (enrollIndex === -1) {
      return res.status(404).json({ success: false, message: 'Enrollment not found.' });
    }

    const enrollment = enrollments[enrollIndex];
    const courses = db.readData('courses');
    const course = courses.find(c => c.id === enrollment.courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Associated course not found.' });
    }

    // Calculate progress percent
    const totalLessons = course.lessons.length;
    const completedCount = completedLessons.length;
    const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    enrollments[enrollIndex] = {
      ...enrollment,
      completedLessons,
      progressPercent,
      lastUpdated: new Date().toISOString()
    };

    db.writeData('enrollments', enrollments);
    res.status(200).json({ success: true, message: 'Progress updated successfully', data: enrollments[enrollIndex] });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  enrollInCourse,
  getEnrollmentsByStudent,
  updateProgress
};
