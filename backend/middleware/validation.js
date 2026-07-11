const validateCourse = (req, res, next) => {
  const { title, description, instructor, duration, difficulty, category } = req.body;
  if (!title || !description || !instructor || !duration || !difficulty || !category) {
    return res.status(400).json({
      success: false,
      message: 'All fields (title, description, instructor, duration, difficulty, category) are required.'
    });
  }
  next();
};

const validateLesson = (req, res, next) => {
  const { title, duration, content } = req.body;
  if (!title || !duration || !content) {
    return res.status(400).json({
      success: false,
      message: 'All fields (title, duration, content) are required.'
    });
  }
  next();
};

const validateQuiz = (req, res, next) => {
  const { courseId, question, options, answer, explanation } = req.body;
  if (!courseId || !question || !Array.isArray(options) || options.length < 2 || answer === undefined || !explanation) {
    return res.status(400).json({
      success: false,
      message: 'Fields (courseId, question, options [min 2], answer [index], explanation) are required.'
    });
  }
  next();
};

const validateProject = (req, res, next) => {
  const { title, difficulty, description, features, technologies } = req.body;
  if (!title || !difficulty || !description || !Array.isArray(features) || !Array.isArray(technologies)) {
    return res.status(400).json({
      success: false,
      message: 'Fields (title, difficulty, description, features [array], technologies [array]) are required.'
    });
  }
  next();
};

module.exports = {
  validateCourse,
  validateLesson,
  validateQuiz,
  validateProject
};
