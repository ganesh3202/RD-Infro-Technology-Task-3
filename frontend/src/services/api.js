import axios from 'axios';

// Base API URL linked through Vite Proxy
const API = axios.create({
  baseURL: '',
  timeout: 5000,
});

// Mock Fallback Database using LocalStorage in case the backend is not running
const MOCK_STORAGE_KEY_PREFIX = 'javaverse_mock_';

const getMockData = (key, defaultData) => {
  const data = localStorage.getItem(MOCK_STORAGE_KEY_PREFIX + key);
  if (!data) {
    localStorage.setItem(MOCK_STORAGE_KEY_PREFIX + key, JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(data);
};

const saveMockData = (key, data) => {
  localStorage.setItem(MOCK_STORAGE_KEY_PREFIX + key, JSON.stringify(data));
};

// Initial local fallbacks (matching the JSON structure in backend)
const fallbackCourses = [
  {
    id: "course-1",
    title: "Java Fundamentals: Beginner Basics",
    description: "Learn the absolute basics of Java, from setup to variables, operators, and basic user inputs.",
    instructor: "Dr. James Gosling",
    duration: "8 hours",
    difficulty: "Beginner",
    category: "Core Java",
    lessons: [
      { id: "lesson-1", title: "Introduction to Java", duration: "15 mins", content: "Java is a class-based, object-oriented, multi-platform, secure programming language developed by Sun Microsystems in 1995. Its core philosophy is 'Write Once, Run Anywhere' (WORA)." },
      { id: "lesson-2", title: "Features of Java", duration: "20 mins", content: "Key features include: Platform Independent, Object-Oriented, Robust, Secure, Multithreaded, Architecture Neutral, Portable, and High Performance." },
      { id: "lesson-3", title: "Java Editions: JSE, JEE, JME", duration: "15 mins", content: "Java Standard Edition (JSE) is for core APIs. Java Enterprise Edition (JEE) adds web and enterprise features. Java Micro Edition (JME) is for mobile and embedded devices." },
      { id: "lesson-4", title: "Java Installation and JDK Setup", duration: "25 mins", content: "Download JDK (Java Development Kit) from Oracle or OpenJDK, install it, and set up your system PATH variable to point to the JDK bin directory." },
      { id: "lesson-5", title: "JVM, JRE, and JDK", duration: "20 mins", content: "JDK is the development toolkit. JRE provides libraries and runtime environments. JVM (Java Virtual Machine) executes the compiled Java bytecode." },
      { id: "lesson-6", title: "First Java Program", duration: "20 mins", content: "A simple HelloWorld program:\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, JavaVerse!\");\n    }\n}\n```" },
      { id: "lesson-7", title: "Java Program Structure", duration: "15 mins", content: "Every Java program must have a class. The entry point is always `public static void main(String[] args)`. Code statement blocks are wrapped in curly braces." },
      { id: "lesson-8", title: "Comments in Java", duration: "10 mins", content: "Java supports single-line comments using `//`, multi-line comments using `/* ... */`, and documentation comments using `/** ... */`." },
      { id: "lesson-9", title: "Variables", duration: "15 mins", content: "Variables are containers for storing data. Declare variables with a type, e.g., `int speedLimit = 80;`. Java is strongly typed." },
      { id: "lesson-10", title: "Data Types", duration: "20 mins", content: "Primitive types: byte, short, int, long, float, double, char, boolean. Non-primitive types: String, Arrays, Classes, Interfaces." },
      { id: "lesson-11", title: "Type Casting", duration: "15 mins", content: "Widening casting (automatic) converts smaller to larger types. Narrowing casting (manual) converts larger to smaller, e.g., `int x = (int) 5.99;`." },
      { id: "lesson-12", title: "Operators", duration: "20 mins", content: "Arithmetic (+, -, *, /), Relational (==, !=, <, >), Logical (&&, ||, !), Assignment (=, +=), Bitwise (&, |), and Ternary (condition ? x : y)." },
      { id: "lesson-13", title: "User Input using Scanner", duration: "25 mins", content: "Use `java.util.Scanner` to read input:\n```java\nimport java.util.Scanner;\nScanner scanner = new Scanner(System.in);\nSystem.out.print(\"Enter name: \");\nString name = scanner.nextLine();\n```" }
    ]
  },
  {
    "id": "course-2",
    "title": "Java Control Flow, Arrays & Strings",
    "description": "Master loops, conditions, multidimensional arrays, string manipulations, methods, and recursion.",
    "instructor": "Sarah Connor",
    "duration": "10 hours",
    "difficulty": "Beginner",
    "category": "Core Java",
    "lessons": [
      { "id": "lesson-14", "title": "Conditional Statements", "duration": "15 mins", "content": "Use `if`, `else if`, and `else` to control code path based on boolean expressions. Example: `if (age >= 18) { ... }`." },
      { "id": "lesson-15", "title": "Switch Statement", "duration": "20 mins", "content": "The `switch` statement selects one of many code blocks to execute based on a variable value. Supports byte, short, char, int, String, and Enums." },
      { "id": "lesson-16", "title": "Loops", "duration": "25 mins", "content": "Java supports `for` loops, `while` loops, `do-while` loops, and `for-each` loops (enhanced for loop) for iterating collections/arrays." },
      { "id": "lesson-17", "title": "Break and Continue", "duration": "15 mins", "content": "Use `break` to jump out of a loop. Use `continue` to break one iteration in the loop and continue with the next iteration." },
      { "id": "lesson-18", "title": "Arrays", "duration": "20 mins", "content": "An array is a collection of similar types of elements at contiguous memory locations. Example: `int[] numbers = {1, 2, 3, 4, 5};`." },
      { "id": "lesson-19", "title": "Two-Dimensional Arrays", "duration": "25 mins", "content": "A multi-dimensional array is an array of arrays. Declared as: `int[][] matrix = new int[3][3];` or initialized with values." },
      { "id": "lesson-20", "title": "Strings", "duration": "20 mins", "content": "Strings represent a sequence of characters. In Java, Strings are immutable objects. String literals are stored in the String Pool." },
      { "id": "lesson-21", "title": "String Methods", "duration": "20 mins", "content": "Useful methods: `length()`, `toLowerCase()`, `toUpperCase()`, `indexOf()`, `substring()`, `equals()`, `replace()`, `trim()`." },
      { "id": "lesson-22", "title": "StringBuilder and StringBuffer", "duration": "25 mins", "content": "Used to create mutable strings. `StringBuffer` is synchronized (thread-safe), while `StringBuilder` is not synchronized and is faster." },
      { "id": "lesson-23", "title": "Methods", "duration": "20 mins", "content": "A method is a block of code which only runs when it is called. You can pass data (parameters) into it and return values." },
      { "id": "lesson-24", "title": "Method Overloading", "duration": "20 mins", "content": "Allows multiple methods to have the same name but different parameters (by number, type, or order). Overloading is compile-time polymorphism." },
      { "id": "lesson-25", "title": "Recursion", "duration": "25 mins", "content": "The technique of making a method call itself. Requires a base case to terminate execution. Example: calculating factorials or Fibonacci series." },
      { "id": "lesson-26", "title": "Command Line Arguments", "duration": "15 mins", "content": "Arguments passed to the Java program at execution time. Accessed in the main method parameter `String[] args`." }
    ]
  },
  {
    "id": "course-3",
    "title": "Object-Oriented Programming (OOP) in Java",
    "description": "Understand classes, constructors, encapsulation, inheritance, polymorphism, interfaces, and packages.",
    "instructor": "Dr. James Gosling",
    "duration": "12 hours",
    "difficulty": "Intermediate",
    "category": "Core Java",
    "lessons": [
      { "id": "lesson-27", "title": "Classes and Objects", "duration": "20 mins", "content": "A Class is a blueprint or template for creating objects. An Object is an instance of a class containing states (attributes) and behaviors (methods)." },
      { "id": "lesson-28", "title": "Constructors", "duration": "20 mins", "content": "A constructor is a special block of code similar to a method that initializes newly created objects. It has no return type and shares the class name." },
      { "id": "lesson-29", "title": "Constructor Overloading", "duration": "20 mins", "content": "A class can have multiple constructors with different parameter lists. It helps initialize objects in different ways." },
      { "id": "lesson-30", "title": "this Keyword", "duration": "15 mins", "content": "`this` refers to the current object instance. Useful to differentiate field names from parameter names, call other constructors, etc." },
      { "id": "lesson-31", "title": "static Keyword", "duration": "20 mins", "content": "`static` belongs to the class rather than instances. Used for static variables (shared memory) and static methods (called without creating objects)." },
      { "id": "lesson-32", "title": "Encapsulation", "duration": "20 mins", "content": "Wrapping code and data together into a single unit. Achieved by making class variables `private` and exposing public getters and setters." },
      { "id": "lesson-33", "title": "Inheritance", "duration": "25 mins", "content": "A mechanism where one class acquires properties and behaviors of a parent class. Achieved using the `extends` keyword." },
      { "id": "lesson-34", "title": "Types of Inheritance", "duration": "20 mins", "content": "Java supports Single, Multilevel, and Hierarchical inheritance. Multiple inheritance is NOT supported via classes, but is supported via interfaces." },
      { "id": "lesson-35", "title": "super Keyword", "duration": "20 mins", "content": "`super` is a reference variable used to refer to immediate parent class objects (methods, constructors, or variables)." },
      { "id": "lesson-36", "title": "Method Overriding", "duration": "20 mins", "content": "When a subclass provides a specific implementation for a method declared in the parent class. Overriding is runtime polymorphism." },
      { "id": "lesson-37", "title": "Polymorphism", "duration": "25 mins", "content": "The ability of an object to take on many forms. Compile-time: Method Overloading. Runtime: Method Overriding (Dynamic Method Dispatch)." },
      { "id": "lesson-38", "title": "Abstraction", "duration": "20 mins", "content": "Hiding implementation details and showing only functionality to the user. Achieved using abstract classes and interfaces." },
      { "id": "lesson-39", "title": "Abstract Classes", "duration": "25 mins", "content": "A class declared with the `abstract` keyword. Cannot be instantiated. Can contain both abstract methods (no body) and concrete methods." },
      { "id": "lesson-40", "title": "Interfaces", "duration": "25 mins", "content": "A blueprint of a class containing static constants and abstract methods. Since Java 8, it can also have default and static methods." },
      { "id": "lesson-41", "title": "Multiple Inheritance using Interfaces", "duration": "20 mins", "content": "A Java class can implement multiple interfaces, allowing it to inherit specifications and default implementations from multiple sources." },
      { "id": "lesson-42", "title": "Packages", "duration": "15 mins", "content": "A namespace that groups a set of related classes, interfaces, and sub-packages. Declared using the `package` keyword." },
      { "id": "lesson-43", "title": "Access Modifiers", "duration": "20 mins", "content": "Controls access visibility: `private` (class-only), `default` (package-only), `protected` (package & subclass), and `public` (accessible anywhere)." },
      { "id": "lesson-44", "title": "final Keyword", "duration": "15 mins", "content": "Used to restrict changes. Final variable: cannot be reassigned. Final method: cannot be overridden. Final class: cannot be inherited." },
      { "id": "lesson-45", "title": "Object Class", "duration": "15 mins", "content": "`java.lang.Object` is the root of the class hierarchy. Every class has Object as a superclass." },
      { "id": "lesson-46", "title": "Inner Classes", "duration": "20 mins", "content": "A class defined within another class. Can access all variables and methods of the outer class." },
      { "id": "lesson-47", "title": "Anonymous Classes", "duration": "20 mins", "content": "An inner class without a name, declared and instantiated in a single statement. Useful for overrides." },
      { "id": "lesson-48", "title": "Enum", "duration": "20 mins", "content": "An Enum is a special class representing a group of constants. Example: `enum Level { LOW, MEDIUM, HIGH }`." }
    ]
  }
];

const fallbackProjects = [
  { id: "proj-1", title: "Calculator Application", difficulty: "Beginner", description: "A console-based basic calculator that performs arithmetic calculations.", features: ["Arithmetic operations", "Scanner input", "Boundary validations"], technologies: ["Java SE", "Scanner", "OOP"] },
  { id: "proj-2", title: "Student Management System", difficulty: "Beginner", description: "A terminal application to manage student records and tuition fees.", features: ["Unique IDs", "Enrollment records", "Fee tracking"], technologies: ["Java OOP", "Arrays"] },
  { id: "proj-3", title: "Library Management System", difficulty: "Beginner", description: "A catalog database tracking library book stock, lending, and returns.", features: ["Check out/in", "Title searches", "Quantity metrics"], technologies: ["Java core", "Collections"] },
  { id: "proj-4", title: "Bank Management System", difficulty: "Intermediate", description: "Simulating deposit, withdrawal, interest calculation, and safe transfers.", features: ["Savings accounts", "Interest engine", "Transaction safety"], technologies: ["Polymorphism", "Exceptions"] }
];

const fallbackQuizzes = [
  { id: "q-1", courseId: "course-1", question: "Which component of Java is responsible for running bytecode?", options: ["JDK", "JRE", "JVM", "JIT"], answer: 2, explanation: "The JVM runs the compiled bytecode." },
  { id: "q-2", courseId: "course-1", question: "What is the size of the float data type in Java?", options: ["8 bits", "16 bits", "32 bits", "64 bits"], answer: 2, explanation: "Float takes 32 bits." }
];

// Helper to handle Axios response standard structure
const resolveRequest = (data, message = 'Success') => {
  return Promise.resolve({
    data: {
      success: true,
      message,
      data
    }
  });
};

// API Services object
export const api = {
  // Courses
  getCourses: () => {
    return API.get('/api/courses')
      .catch(() => {
        const data = getMockData('courses', fallbackCourses);
        return resolveRequest(data);
      });
  },
  
  getCourse: (id) => {
    return API.get(`/api/courses/${id}`)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        const course = courses.find(c => c.id === id);
        return resolveRequest(course);
      });
  },

  createCourse: (data) => {
    return API.post('/api/courses', data)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        const newCourse = { ...data, id: `course-${Date.now()}`, lessons: [] };
        courses.push(newCourse);
        saveMockData('courses', courses);
        return resolveRequest(newCourse, 'Course created locally');
      });
  },

  updateCourse: (id, data) => {
    return API.put(`/api/courses/${id}`, data)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        const idx = courses.findIndex(c => c.id === id);
        if (idx !== -1) {
          courses[idx] = { ...courses[idx], ...data };
          saveMockData('courses', courses);
          return resolveRequest(courses[idx], 'Course updated locally');
        }
        return Promise.reject(new Error('Course not found'));
      });
  },

  deleteCourse: (id) => {
    return API.delete(`/api/courses/${id}`)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        const filtered = courses.filter(c => c.id !== id);
        saveMockData('courses', filtered);
        return resolveRequest(null, 'Course deleted locally');
      });
  },

  // Lessons
  getLessons: (courseId) => {
    return API.get(`/api/courses/${courseId}/lessons`)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        const course = courses.find(c => c.id === courseId);
        return resolveRequest(course ? course.lessons : []);
      });
  },

  addLesson: (courseId, data) => {
    return API.post(`/api/courses/${courseId}/lessons`, data)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        const idx = courses.findIndex(c => c.id === courseId);
        if (idx !== -1) {
          const newLesson = { ...data, id: `lesson-${Date.now()}` };
          courses[idx].lessons.push(newLesson);
          saveMockData('courses', courses);
          return resolveRequest(newLesson, 'Lesson added locally');
        }
        return Promise.reject(new Error('Course not found'));
      });
  },

  updateLesson: (lessonId, data) => {
    return API.put(`/api/lessons/${lessonId}`, data)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        let updated = null;
        for (let c of courses) {
          const idx = c.lessons.findIndex(l => l.id === lessonId);
          if (idx !== -1) {
            c.lessons[idx] = { ...c.lessons[idx], ...data };
            updated = c.lessons[idx];
            break;
          }
        }
        if (updated) {
          saveMockData('courses', courses);
          return resolveRequest(updated, 'Lesson updated locally');
        }
        return Promise.reject(new Error('Lesson not found'));
      });
  },

  deleteLesson: (lessonId) => {
    return API.delete(`/api/lessons/${lessonId}`)
      .catch(() => {
        const courses = getMockData('courses', fallbackCourses);
        let deleted = false;
        for (let c of courses) {
          const originalLen = c.lessons.length;
          c.lessons = c.lessons.filter(l => l.id !== lessonId);
          if (c.lessons.length < originalLen) {
            deleted = true;
            break;
          }
        }
        if (deleted) {
          saveMockData('courses', courses);
          return resolveRequest(null, 'Lesson deleted locally');
        }
        return Promise.reject(new Error('Lesson not found'));
      });
  },

  // Enrollments
  enroll: (studentId, courseId) => {
    return API.post('/api/enrollments', { studentId, courseId })
      .catch(() => {
        const enrollments = getMockData('enrollments', []);
        const already = enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
        if (already) return resolveRequest(already, 'Already enrolled');
        
        const courses = getMockData('courses', fallbackCourses);
        const course = courses.find(c => c.id === courseId);
        
        const newEnroll = {
          id: `enroll-${Date.now()}`,
          studentId,
          courseId,
          courseTitle: course ? course.title : 'Java Course',
          difficulty: course ? course.difficulty : 'Beginner',
          completedLessons: [],
          progressPercent: 0,
          enrolledAt: new Date().toISOString()
        };
        enrollments.push(newEnroll);
        saveMockData('enrollments', enrollments);
        return resolveRequest(newEnroll, 'Enrolled locally');
      });
  },

  getEnrollments: (studentId) => {
    return API.get(`/api/enrollments/${studentId}`)
      .catch(() => {
        const enrollments = getMockData('enrollments', []);
        const filtered = enrollments.filter(e => e.studentId === studentId);
        return resolveRequest(filtered);
      });
  },

  updateProgress: (id, completedLessons) => {
    return API.put(`/api/enrollments/${id}/progress`, { completedLessons })
      .catch(() => {
        const enrollments = getMockData('enrollments', []);
        const idx = enrollments.findIndex(e => e.id === id);
        if (idx !== -1) {
          const courses = getMockData('courses', fallbackCourses);
          const course = courses.find(c => c.id === enrollments[idx].courseId);
          const total = course ? course.lessons.length : 1;
          const pct = Math.round((completedLessons.length / total) * 100);
          
          enrollments[idx] = {
            ...enrollments[idx],
            completedLessons,
            progressPercent: pct,
            lastUpdated: new Date().toISOString()
          };
          saveMockData('enrollments', enrollments);
          return resolveRequest(enrollments[idx], 'Progress updated locally');
        }
        return Promise.reject(new Error('Enrollment not found'));
      });
  },

  // Quizzes
  getQuizzes: (courseId) => {
    return API.get(`/api/quizzes/${courseId}`)
      .catch(() => {
        const quizzes = getMockData('quizzes', fallbackQuizzes);
        const filtered = quizzes.filter(q => q.courseId === courseId);
        return resolveRequest(filtered);
      });
  },

  createQuiz: (data) => {
    return API.post('/api/quizzes', data)
      .catch(() => {
        const quizzes = getMockData('quizzes', fallbackQuizzes);
        const newQuiz = { ...data, id: `q-${Date.now()}` };
        quizzes.push(newQuiz);
        saveMockData('quizzes', quizzes);
        return resolveRequest(newQuiz, 'Quiz created locally');
      });
  },

  submitQuiz: (questionId, answer) => {
    return API.post(`/api/quizzes/${questionId}/submit`, { answer })
      .catch(() => {
        const quizzes = getMockData('quizzes', fallbackQuizzes);
        const q = quizzes.find(item => item.id === questionId);
        if (q) {
          const isCorrect = q.answer === parseInt(answer, 10);
          return resolveRequest({
            isCorrect,
            correctAnswer: q.answer,
            explanation: q.explanation
          });
        }
        return Promise.reject(new Error('Quiz question not found'));
      });
  },

  // Projects
  getProjects: () => {
    return API.get('/api/projects')
      .catch(() => {
        const data = getMockData('projects', fallbackProjects);
        return resolveRequest(data);
      });
  },

  createProject: (data) => {
    return API.post('/api/projects', data)
      .catch(() => {
        const projects = getMockData('projects', fallbackProjects);
        const newProj = { ...data, id: `proj-${Date.now()}` };
        projects.push(newProj);
        saveMockData('projects', projects);
        return resolveRequest(newProj, 'Project created locally');
      });
  },

  updateProject: (id, data) => {
    return API.put(`/api/projects/${id}`, data)
      .catch(() => {
        const projects = getMockData('projects', fallbackProjects);
        const idx = projects.findIndex(p => p.id === id);
        if (idx !== -1) {
          projects[idx] = { ...projects[idx], ...data };
          saveMockData('projects', projects);
          return resolveRequest(projects[idx], 'Project updated locally');
        }
        return Promise.reject(new Error('Project not found'));
      });
  },

  deleteProject: (id) => {
    return API.delete(`/api/projects/${id}`)
      .catch(() => {
        const projects = getMockData('projects', fallbackProjects);
        const filtered = projects.filter(p => p.id !== id);
        saveMockData('projects', filtered);
        return resolveRequest(null, 'Project deleted locally');
      });
  }
};
