const db = require('../models/db');

// --- Courses Controller ---

// GET /api/courses
const getAllCourses = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    res.status(200).json({ success: true, count: courses.length, data: courses });
  } catch (error) {
    next(error);
  }
};

// GET /api/courses/:id
const getCourseById = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    const course = courses.find(c => c.id === req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses
const createCourse = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    const newCourse = {
      id: `course-${Date.now()}`,
      title: req.body.title,
      description: req.body.description,
      instructor: req.body.instructor,
      duration: req.body.duration,
      difficulty: req.body.difficulty,
      category: req.body.category,
      lessons: req.body.lessons || []
    };
    courses.push(newCourse);
    db.writeData('courses', courses);
    res.status(201).json({ success: true, message: 'Course created successfully', data: newCourse });
  } catch (error) {
    next(error);
  }
};

// PUT /api/courses/:id
const updateCourse = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    const courseIndex = courses.findIndex(c => c.id === req.params.id);
    if (courseIndex === -1) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    const updatedCourse = {
      ...courses[courseIndex],
      title: req.body.title,
      description: req.body.description,
      instructor: req.body.instructor,
      duration: req.body.duration,
      difficulty: req.body.difficulty,
      category: req.body.category,
      lessons: req.body.lessons || courses[courseIndex].lessons
    };
    
    courses[courseIndex] = updatedCourse;
    db.writeData('courses', courses);
    res.status(200).json({ success: true, message: 'Course updated successfully', data: updatedCourse });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/courses/:id
const deleteCourse = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    const filteredCourses = courses.filter(c => c.id !== req.params.id);
    if (courses.length === filteredCourses.length) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    db.writeData('courses', filteredCourses);
    res.status(200).json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// --- Lessons Controller ---

// GET /api/courses/:id/lessons
const getLessonsByCourse = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    const course = courses.find(c => c.id === req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.status(200).json({ success: true, count: course.lessons.length, data: course.lessons });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses/:id/lessons
const addLesson = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    const courseIndex = courses.findIndex(c => c.id === req.params.id);
    if (courseIndex === -1) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    const newLesson = {
      id: `lesson-${Date.now()}`,
      title: req.body.title,
      duration: req.body.duration,
      content: req.body.content
    };
    
    courses[courseIndex].lessons.push(newLesson);
    db.writeData('courses', courses);
    res.status(201).json({ success: true, message: 'Lesson added successfully', data: newLesson });
  } catch (error) {
    next(error);
  }
};

// PUT /api/lessons/:id
const updateLesson = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    let lessonFound = false;
    let updatedLessonObj = null;

    for (let c of courses) {
      const lessonIndex = c.lessons.findIndex(l => l.id === req.params.id);
      if (lessonIndex !== -1) {
        c.lessons[lessonIndex] = {
          ...c.lessons[lessonIndex],
          title: req.body.title,
          duration: req.body.duration,
          content: req.body.content
        };
        updatedLessonObj = c.lessons[lessonIndex];
        lessonFound = true;
        break;
      }
    }

    if (!lessonFound) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    db.writeData('courses', courses);
    res.status(200).json({ success: true, message: 'Lesson updated successfully', data: updatedLessonObj });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/lessons/:id
const deleteLesson = (req, res, next) => {
  try {
    const courses = db.readData('courses');
    let lessonFound = false;

    for (let c of courses) {
      const originalLength = c.lessons.length;
      c.lessons = c.lessons.filter(l => l.id !== req.params.id);
      if (c.lessons.length < originalLength) {
        lessonFound = true;
        break;
      }
    }

    if (!lessonFound) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    db.writeData('courses', courses);
    res.status(200).json({ success: true, message: 'Lesson deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getLessonsByCourse,
  addLesson,
  updateLesson,
  deleteLesson
};
