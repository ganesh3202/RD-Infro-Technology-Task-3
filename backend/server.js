const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic sanity check route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the JavaVerse REST API!'
  });
});

// Route imports
const coursesRouter = require('./routes/courses');
const lessonsRouter = require('./routes/lessons');
const enrollmentsRouter = require('./routes/enrollments');
const quizzesRouter = require('./routes/quizzes');
const projectsRouter = require('./routes/projects');

// Mount routes
app.use('/api/courses', coursesRouter);
app.use('/api/lessons', lessonsRouter);
app.use('/api/enrollments', enrollmentsRouter);
app.use('/api/quizzes', quizzesRouter);
app.use('/api/projects', projectsRouter);

// Handle unknown API endpoints
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Global error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
