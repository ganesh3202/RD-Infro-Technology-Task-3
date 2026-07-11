# JavaVerse - Java Programming Learning Platform

JavaVerse is a premium, full-stack e-learning web application built to guide students through the complete Java programming landscape from beginner variables up to enterprise-level Spring Boot API architectures.

---

## 🚀 Key Features

1. **Structured Learning Roadmap**: Visual timeline tracking 7 learning steps with interactive locking/unlocking states.
2. **Comprehensive Course Catalog**: Preloaded with 8 extensive courses covering all 120 key Java topics.
3. **Interactive Code Playground**: Inline simulator editor running sample applications with console output screens.
4. **Time-based Quizzes**: 15+ multiple choice quiz tests checking topic comprehensions with explainers.
5. **12 Practical Projects**: Structured project cards (e.g. Bank Management, E-Commerce API) with setup guides.
6. **Student Progress Space**: Personal dashboard reporting learning streaks, completed lessons, and achievement badges.
7. **Modular Admin CMS Dashboard**: Panel enabling content authors to add/edit/delete courses, lessons, quizzes, and project cards.
8. **Resilient Offline Fallback**: Frontend API handles connection timeouts by falling back to LocalStorage mock engines, ensuring the app is always demonstratable.

---

## 🛠️ Technology Stack

* **Frontend**: React.js, Vite, React Router DOM, Lucide Icons, Framer Motion
* **Styling**: Premium Glassmorphism Design System (Vanilla CSS Custom variables)
* **Backend**: Node.js + Express.js REST API
* **Database**: Modular JSON database layer (repository pattern ready for MongoDB Mongoose migration)
* **API Testing**: Postman configurations ready

---

## 📂 Project Structure

```text
java_web/
├── backend/
│   ├── data/                 # JSON Database store
│   │   ├── courses.json
│   │   ├── enrollments.json
│   │   ├── projects.json
│   │   └── quizzes.json
│   ├── controllers/          # Business logic handlers
│   ├── middleware/           # Validators & Error Catchers
│   ├── models/               # fs DB reader / writer
│   ├── routes/               # Express endpoints routers
│   ├── .env
│   ├── server.js             # API entrypoint script
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # View pages
│   │   ├── services/         # Axios API connection
│   │   ├── App.jsx           # Routing hub
│   │   ├── index.css         # Styling system
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js        # API proxy setups
│   └── package.json
└── README.md
```

---

## 💻 Installation & Execution

### Prerequisites
* **Node.js** (v16.0.0 or higher) installed on your machine.

---

### Step 1: Run the Backend API Server

1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the server dependencies:
   ```bash
   npm install
   ```
3. Start the Node.js API server in development mode:
   ```bash
   npm run dev
   ```
   *The backend will boot up on **`http://localhost:5000`**.*

---

### Step 2: Run the Frontend client App

1. Open a new terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the client dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *Open **`http://localhost:3000`** in your browser to view the premium JavaVerse UI!*

---

## 📡 REST API Endpoint Documentation

### 📚 Course Syllabus Endpoints

* **GET `/api/courses`**: Fetch all courses.
* **GET `/api/courses/:id`**: Fetch a single course by its ID.
* **POST `/api/courses`**: Create a new course (Requires validation).
* **PUT `/api/courses/:id`**: Update an existing course details.
* **DELETE `/api/courses/:id`**: Delete a course and its nested lessons.

---

### 📝 Lessons Endpoints

* **GET `/api/courses/:id/lessons`**: Get lessons list for a specific course.
* **POST `/api/courses/:id/lessons`**: Add a lesson into a course syllabus.
* **PUT `/api/lessons/:id`**: Update lesson text content or title.
* **DELETE `/api/lessons/:id`**: Delete a lesson from its parent course.

---

### 🎓 Enrollments & Progress Endpoints

* **POST `/api/enrollments`**: Enroll a student in a course.
  * **Payload**:
    ```json
    {
      "studentId": "student-1",
      "courseId": "course-1"
    }
    ```
* **GET `/api/enrollments/:studentId`**: Retrieve all enrolled courses for a student.
* **PUT `/api/enrollments/:id/progress`**: Record completed lesson IDs and update overall progress percentage.
  * **Payload**:
    ```json
    {
      "completedLessons": ["lesson-1", "lesson-2"]
    }
    ```

---

### ❓ Quizzes Endpoints

* **GET `/api/quizzes/:courseId`**: Retrieve quiz question set for a course.
* **POST `/api/quizzes`**: Create a new quiz question.
  * **Payload**:
    ```json
    {
      "courseId": "course-1",
      "question": "Which of these is a primitive data type?",
      "options": ["String", "int", "Array", "Class"],
      "answer": 1,
      "explanation": "int is a primitive type, while String, Array, and Class are reference objects."
    }
    ```
* **POST `/api/quizzes/:id/submit`**: Submit user selection for score validation.
  * **Payload**:
    ```json
    {
      "answer": 1
    }
    ```

---

### 📁 Guided Projects Endpoints

* **GET `/api/projects`**: Get all guided portfolio projects.
* **POST `/api/projects`**: Add a new project card.
  * **Payload**:
    ```json
    {
      "title": "To-Do List Application",
      "difficulty": "Beginner",
      "description": "Manage tasks efficiently. Create, check off, and delete items.",
      "features": ["Create tasks", "Mark completed", "Save to text file"],
      "technologies": ["File handling", "Scanner", "ArrayList"]
    }
    ```
* **PUT `/api/projects/:id`**: Edit an existing project card details.
* **DELETE `/api/projects/:id`**: Delete a project card from listings.
