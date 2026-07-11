import React, { useEffect, useState } from 'react';
import { Settings, Plus, Edit2, Trash2, BookOpen, HelpCircle, FolderGit, X, LayoutGrid } from 'lucide-react';
import { api } from '../services/api';

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'quizzes' | 'projects'

  // Modal State
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [courseFormMode, setCourseFormMode] = useState('add'); // 'add' | 'edit'
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [courseFormData, setCourseFormData] = useState({
    title: '', description: '', instructor: 'Sarah Connor', duration: '10 hours', difficulty: 'Beginner', category: 'Core Java'
  });

  // Nested Lesson Modal
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [lessonFormData, setLessonFormData] = useState({ title: '', duration: '15 mins', content: '', courseId: '' });

  // Quiz Modal State
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizFormData, setQuizFormData] = useState({ courseId: '', question: '', options: ['', '', '', ''], answer: '0', explanation: '' });

  // Project Modal State
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectFormData, setProjectFormData] = useState({ title: '', difficulty: 'Beginner', description: '', features: '', technologies: '' });

  // Notifications
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const loadAllAdminData = async () => {
    try {
      setLoading(true);
      const coursesRes = await api.getCourses();
      const projectsRes = await api.getProjects();
      
      // Load all quizzes (aggregate for all courses)
      let allQuizzes = [];
      if (coursesRes.data.success) {
        setCourses(coursesRes.data.data);
        for (let course of coursesRes.data.data) {
          const qRes = await api.getQuizzes(course.id);
          if (qRes.data.success) {
            allQuizzes = [...allQuizzes, ...qRes.data.data];
          }
        }
        setQuizzes(allQuizzes);
      }

      if (projectsRes.data.success) {
        setProjects(projectsRes.data.data);
      }
    } catch (error) {
      console.error("Error loading admin dashboard stats", error);
    } finally {
      setLoading(false);
    }
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // --- Course CRUD Handlers ---

  const handleOpenCourseAdd = () => {
    setCourseFormMode('add');
    setCourseFormData({ title: '', description: '', instructor: 'Sarah Connor', duration: '10 hours', difficulty: 'Beginner', category: 'Core Java' });
    setShowCourseModal(true);
  };

  const handleOpenCourseEdit = (course) => {
    setCourseFormMode('edit');
    setEditingCourseId(course.id);
    setCourseFormData({
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      duration: course.duration,
      difficulty: course.difficulty,
      category: course.category
    });
    setShowCourseModal(true);
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    try {
      if (courseFormMode === 'add') {
        const res = await api.createCourse(courseFormData);
        if (res.data.success) {
          triggerToast('Course added successfully!');
        }
      } else {
        const res = await api.updateCourse(editingCourseId, courseFormData);
        if (res.data.success) {
          triggerToast('Course details updated successfully!');
        }
      }
      setShowCourseModal(false);
      loadAllAdminData();
    } catch (error) {
      console.error("Course submit error", error);
      triggerToast('Error saving course info.');
    }
  };

  const handleCourseDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course? All associated lessons will be removed.")) return;
    try {
      const res = await api.deleteCourse(id);
      if (res.data.success) {
        triggerToast('Course deleted.');
        loadAllAdminData();
      }
    } catch (error) {
      console.error("Error deleting course", error);
    }
  };

  // --- Lesson Handlers ---

  const handleOpenLessonAdd = (courseId) => {
    setLessonFormData({ title: '', duration: '20 mins', content: '', courseId });
    setShowLessonModal(true);
  };

  const handleLessonSubmit = async (e) => {
    e.preventDefault();
    try {
      const { courseId, title, duration, content } = lessonFormData;
      const res = await api.addLesson(courseId, { title, duration, content });
      if (res.data.success) {
        triggerToast('Lesson added to course successfully!');
        setShowLessonModal(false);
        loadAllAdminData();
      }
    } catch (error) {
      console.error("Error adding lesson", error);
    }
  };

  // --- Quiz Handlers ---

  const handleOpenQuizAdd = () => {
    setQuizFormData({ courseId: courses[0]?.id || '', question: '', options: ['', '', '', ''], answer: '0', explanation: '' });
    setShowQuizModal(true);
  };

  const handleQuizSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...quizFormData,
        answer: parseInt(quizFormData.answer, 10)
      };
      const res = await api.createQuiz(payload);
      if (res.data.success) {
        triggerToast('Quiz question created!');
        setShowQuizModal(false);
        loadAllAdminData();
      }
    } catch (error) {
      console.error("Error saving quiz", error);
    }
  };

  // --- Project Handlers ---

  const handleOpenProjectAdd = () => {
    setProjectFormData({ title: '', difficulty: 'Beginner', description: '', features: '', technologies: '' });
    setShowProjectModal(true);
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: projectFormData.title,
        difficulty: projectFormData.difficulty,
        description: projectFormData.description,
        features: projectFormData.features.split('\n').filter(f => f.trim() !== ''),
        technologies: projectFormData.technologies.split(',').map(t => t.trim()).filter(t => t !== '')
      };

      const res = await api.createProject(payload);
      if (res.data.success) {
        triggerToast('New project card created!');
        setShowProjectModal(false);
        loadAllAdminData();
      }
    } catch (error) {
      console.error("Error saving project", error);
    }
  };

  const handleProjectDelete = async (id) => {
    if (!window.confirm("Delete this project card?")) return;
    try {
      const res = await api.deleteProject(id);
      if (res.data.success) {
        triggerToast('Project deleted successfully.');
        loadAllAdminData();
      }
    } catch (error) {
      console.error("Error deleting project", error);
    }
  };

  // Stats aggregate
  const totalLessons = courses.reduce((acc, curr) => acc + (curr.lessons?.length || 0), 0);

  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      {toastMessage && (
        <div className="toast-container">
          <div className="toast toast-success">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      <div className="container">
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>Admin <span className="gradient-text">Console</span></h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>Manage course contents, nested syllabus lessons, quiz templates, and guided projects.</p>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-4" style={{ gap: '20px', marginBottom: '32px' }}>
          <div className="glass-card" style={styles.statCard}>
            <BookOpen size={24} color="var(--color-orange)" />
            <div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{courses.length}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Courses</p>
            </div>
          </div>
          <div className="glass-card" style={styles.statCard}>
            <Settings size={24} color="var(--color-blue)" />
            <div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{totalLessons}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Lessons</p>
            </div>
          </div>
          <div className="glass-card" style={styles.statCard}>
            <HelpCircle size={24} color="var(--color-purple)" />
            <div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{quizzes.length}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quiz Templates</p>
            </div>
          </div>
          <div className="glass-card" style={styles.statCard}>
            <FolderGit size={24} color="#f72585" />
            <div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{projects.length}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Project Cards</p>
            </div>
          </div>
        </div>

        {/* Tabs navigation */}
        <div style={styles.tabsContainer}>
          <div style={styles.tabsGroup}>
            {['courses', 'quizzes', 'projects'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.tabBtn,
                  color: activeTab === tab ? 'var(--color-orange)' : 'var(--text-secondary)',
                  borderBottom: activeTab === tab ? '2px solid var(--color-orange)' : '2px solid transparent'
                }}
              >
                Manage {tab.toUpperCase()}
              </button>
            ))}
          </div>
          
          {/* Action buttons based on active tab */}
          <div>
            {activeTab === 'courses' && (
              <button onClick={handleOpenCourseAdd} className="btn btn-primary" style={styles.actionBtn}>
                <Plus size={16} /> Add Course
              </button>
            )}
            {activeTab === 'quizzes' && (
              <button onClick={handleOpenQuizAdd} className="btn btn-primary" style={styles.actionBtn}>
                <Plus size={16} /> Add Quiz Question
              </button>
            )}
            {activeTab === 'projects' && (
              <button onClick={handleOpenProjectAdd} className="btn btn-primary" style={styles.actionBtn}>
                <Plus size={16} /> Add Project Card
              </button>
            )}
          </div>
        </div>

        {/* CMS Views */}
        {loading ? (
          <div style={styles.centerContainer}>
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="glass-card" style={{ padding: '24px' }}>
            {activeTab === 'courses' && (
              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Course Title</th>
                      <th style={styles.th}>Instructor</th>
                      <th style={styles.th}>Category</th>
                      <th style={styles.th}>Difficulty</th>
                      <th style={styles.th}>Lessons</th>
                      <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(course => (
                      <tr key={course.id} style={styles.tr}>
                        <td style={{ ...styles.td, fontWeight: '600' }}>{course.title}</td>
                        <td style={styles.td}>{course.instructor}</td>
                        <td style={styles.td}>{course.category}</td>
                        <td style={styles.td}>
                          <span style={{
                            ...styles.diffText,
                            color: course.difficulty === 'Beginner' ? 'var(--color-blue)' : 'var(--color-orange)'
                          }}>{course.difficulty}</span>
                        </td>
                        <td style={styles.td}>{course.lessons?.length || 0}</td>
                        <td style={{ ...styles.td, textAlign: 'right' }}>
                          <div style={styles.tableActions}>
                            <button onClick={() => handleOpenLessonAdd(course.id)} className="btn btn-secondary" style={styles.iconActionBtn} title="Add Lesson">
                              <Plus size={14} /> Lesson
                            </button>
                            <button onClick={() => handleOpenCourseEdit(course)} className="btn btn-secondary" style={styles.iconActionBtn} title="Edit Course">
                              <Edit2 size={14} />
                            </button>
                            <button onClick={() => handleCourseDelete(course.id)} className="btn btn-secondary" style={{ ...styles.iconActionBtn, color: '#ef4444' }} title="Delete Course">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'quizzes' && (
              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Course ID</th>
                      <th style={styles.th}>Question</th>
                      <th style={styles.th}>Correct Option Index</th>
                      <th style={styles.th}>Explanation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.map(quiz => (
                      <tr key={quiz.id} style={styles.tr}>
                        <td style={styles.td}>{quiz.courseId}</td>
                        <td style={{ ...styles.td, fontWeight: '500', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {quiz.question}
                        </td>
                        <td style={styles.td}>{quiz.answer}</td>
                        <td style={{ ...styles.td, color: 'var(--text-secondary)', maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {quiz.explanation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'projects' && (
              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Project Title</th>
                      <th style={styles.th}>Difficulty</th>
                      <th style={styles.th}>Technologies</th>
                      <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map(proj => (
                      <tr key={proj.id} style={styles.tr}>
                        <td style={{ ...styles.td, fontWeight: '600' }}>{proj.title}</td>
                        <td style={styles.td}>{proj.difficulty}</td>
                        <td style={styles.td}>{proj.technologies.join(', ')}</td>
                        <td style={{ ...styles.td, textAlign: 'right' }}>
                          <button onClick={() => handleProjectDelete(proj.id)} className="btn btn-secondary" style={{ ...styles.iconActionBtn, color: '#ef4444' }} title="Delete Project">
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* --- Course Modals --- */}
        {showCourseModal && (
          <div className="modal-backdrop" onClick={() => setShowCourseModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <h3>{courseFormMode === 'add' ? 'Add New Course' : 'Edit Course Details'}</h3>
                <button onClick={() => setShowCourseModal(false)} style={styles.closeBtn}><X size={18} /></button>
              </div>
              <form onSubmit={handleCourseSubmit} style={{ padding: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Course Title</label>
                  <input
                    type="text"
                    required
                    value={courseFormData.title}
                    onChange={(e) => setCourseFormData({ ...courseFormData, title: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    required
                    value={courseFormData.description}
                    onChange={(e) => setCourseFormData({ ...courseFormData, description: e.target.value })}
                    className="form-textarea"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Instructor</label>
                    <input
                      type="text"
                      required
                      value={courseFormData.instructor}
                      onChange={(e) => setCourseFormData({ ...courseFormData, instructor: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <input
                      type="text"
                      required
                      value={courseFormData.duration}
                      onChange={(e) => setCourseFormData({ ...courseFormData, duration: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Difficulty</label>
                    <select
                      value={courseFormData.difficulty}
                      onChange={(e) => setCourseFormData({ ...courseFormData, difficulty: e.target.value })}
                      className="form-select"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Professional">Professional</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <input
                      type="text"
                      required
                      value={courseFormData.category}
                      onChange={(e) => setCourseFormData({ ...courseFormData, category: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                  <button type="button" onClick={() => setShowCourseModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Course</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- Nested Lesson Add Modal --- */}
        {showLessonModal && (
          <div className="modal-backdrop" onClick={() => setShowLessonModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <h3>Add Syllabus Lesson</h3>
                <button onClick={() => setShowLessonModal(false)} style={styles.closeBtn}><X size={18} /></button>
              </div>
              <form onSubmit={handleLessonSubmit} style={{ padding: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Lesson Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1. Introduction to Java"
                    value={lessonFormData.title}
                    onChange={(e) => setLessonFormData({ ...lessonFormData, title: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 15 mins"
                    value={lessonFormData.duration}
                    onChange={(e) => setLessonFormData({ ...lessonFormData, duration: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Lesson Documentation Content</label>
                  <textarea
                    required
                    placeholder="Write your markdown tutorial text or Java sample code here..."
                    value={lessonFormData.content}
                    onChange={(e) => setLessonFormData({ ...lessonFormData, content: e.target.value })}
                    className="form-textarea"
                    style={{ minHeight: '200px' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                  <button type="button" onClick={() => setShowLessonModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary">Add Lesson</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- Quiz Modal --- */}
        {showQuizModal && (
          <div className="modal-backdrop" onClick={() => setShowQuizModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <h3>Create Quiz Template Question</h3>
                <button onClick={() => setShowQuizModal(false)} style={styles.closeBtn}><X size={18} /></button>
              </div>
              <form onSubmit={handleQuizSubmit} style={{ padding: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Select Course</label>
                  <select
                    value={quizFormData.courseId}
                    onChange={(e) => setQuizFormData({ ...quizFormData, courseId: e.target.value })}
                    className="form-select"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Quiz Question Prompt</label>
                  <input
                    type="text"
                    required
                    value={quizFormData.question}
                    onChange={(e) => setQuizFormData({ ...quizFormData, question: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {quizFormData.options.map((opt, idx) => (
                    <div key={idx} className="form-group">
                      <label className="form-label">Option {idx + 1}</label>
                      <input
                        type="text"
                        required
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...quizFormData.options];
                          newOpts[idx] = e.target.value;
                          setQuizFormData({ ...quizFormData, options: newOpts });
                        }}
                        className="form-input"
                      />
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Correct Answer Option Index</label>
                    <select
                      value={quizFormData.answer}
                      onChange={(e) => setQuizFormData({ ...quizFormData, answer: e.target.value })}
                      className="form-select"
                    >
                      <option value="0">Option 1</option>
                      <option value="1">Option 2</option>
                      <option value="2">Option 3</option>
                      <option value="3">Option 4</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Detailed Explanation</label>
                    <input
                      type="text"
                      required
                      value={quizFormData.explanation}
                      onChange={(e) => setQuizFormData({ ...quizFormData, explanation: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                  <button type="button" onClick={() => setShowQuizModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary">Create Quiz</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- Project Modal --- */}
        {showProjectModal && (
          <div className="modal-backdrop" onClick={() => setShowProjectModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalHeader}>
                <h3>Create New Project Card</h3>
                <button onClick={() => setShowProjectModal(false)} style={styles.closeBtn}><X size={18} /></button>
              </div>
              <form onSubmit={handleProjectSubmit} style={{ padding: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Project Title</label>
                  <input
                    type="text"
                    required
                    value={projectFormData.title}
                    onChange={(e) => setProjectFormData({ ...projectFormData, title: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Difficulty</label>
                  <select
                    value={projectFormData.difficulty}
                    onChange={(e) => setProjectFormData({ ...projectFormData, difficulty: e.target.value })}
                    className="form-select"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Short Description</label>
                  <textarea
                    required
                    value={projectFormData.description}
                    onChange={(e) => setProjectFormData({ ...projectFormData, description: e.target.value })}
                    className="form-textarea"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Core Features (One per line)</label>
                  <textarea
                    required
                    placeholder="e.g. Math validations&#10;Dynamic CLI entries"
                    value={projectFormData.features}
                    onChange={(e) => setProjectFormData({ ...projectFormData, features: e.target.value })}
                    className="form-textarea"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Technologies (Comma separated)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Java SE, OOP, Scanner"
                    value={projectFormData.technologies}
                    onChange={(e) => setProjectFormData({ ...projectFormData, technologies: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                  <button type="button" onClick={() => setShowProjectModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary">Create Project</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  statCard: {
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    background: 'rgba(255,255,255,0.02)',
  },
  tabsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    marginBottom: '24px',
    paddingBottom: '2px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  tabsGroup: {
    display: 'flex',
    gap: '20px',
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    fontSize: '0.9rem',
    fontWeight: '700',
    padding: '12px 0',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  actionBtn: {
    padding: '8px 16px',
    fontSize: '0.85rem',
  },
  centerContainer: {
    display: 'flex',
    justifyContent: 'center',
    padding: '60px 0',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '0.9rem',
  },
  th: {
    padding: '12px 16px',
    borderBottom: '2px solid rgba(255,255,255,0.08)',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  tr: {
    borderBottom: '1px solid rgba(255,255,255,0.04)',
    transition: 'background 0.2s ease',
  },
  td: {
    padding: '14px 16px',
    color: 'var(--text-primary)',
  },
  diffText: {
    fontWeight: '700',
    fontSize: '0.8rem',
  },
  tableActions: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'flex-end',
  },
  iconActionBtn: {
    padding: '6px 12px',
    fontSize: '0.78rem',
    gap: '4px',
  },
  modalHeader: {
    padding: '16px 20px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
  }
};

export default AdminDashboard;
