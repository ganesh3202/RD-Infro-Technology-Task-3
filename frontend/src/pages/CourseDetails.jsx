import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, Award, ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Notebook, HelpCircle } from 'lucide-react';
import { api } from '../services/api';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrollment, setEnrollment] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [relatedCourses, setRelatedCourses] = useState([]);
  const [personalNotes, setPersonalNotes] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const studentId = 'student-1'; // Mock static student

  useEffect(() => {
    loadCourseDetails();
  }, [id]);

  useEffect(() => {
    // Save/Load notes from LocalStorage per lesson
    if (activeLesson) {
      const savedNote = localStorage.getItem(`note_${id}_${activeLesson.id}`) || '';
      setPersonalNotes(savedNote);
    }
  }, [activeLesson, id]);

  const loadCourseDetails = async () => {
    try {
      setLoading(true);
      const courseRes = await api.getCourse(id);
      if (courseRes.data.success) {
        const courseData = courseRes.data.data;
        setCourse(courseData);

        // Preload first lesson if available
        if (courseData.lessons && courseData.lessons.length > 0) {
          setActiveLesson(courseData.lessons[0]);
          setLessonIndex(0);
        }

        // Fetch enrollment
        const enrollRes = await api.getEnrollments(studentId);
        if (enrollRes.data.success) {
          const matchingEnroll = enrollRes.data.data.find(e => e.courseId === id);
          setEnrollment(matchingEnroll || null);
        }

        // Fetch related courses
        const allRes = await api.getCourses();
        if (allRes.data.success) {
          const related = allRes.data.data.filter(c => c.id !== id && c.category === courseData.category).slice(0, 2);
          setRelatedCourses(related);
        }
      }
    } catch (error) {
      console.error("Error loading course details", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    try {
      const res = await api.enroll(studentId, id);
      if (res.data.success) {
        setEnrollment(res.data.data);
        showToast('Enrolled in course successfully!');
      }
    } catch (error) {
      console.error("Error enrolling in course", error);
    }
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleSaveNotes = (val) => {
    setPersonalNotes(val);
    if (activeLesson) {
      localStorage.setItem(`note_${id}_${activeLesson.id}`, val);
    }
  };

  const toggleLessonComplete = async () => {
    if (!enrollment || !activeLesson) return;

    let completedList = [...enrollment.completedLessons];
    const isCompleted = completedList.includes(activeLesson.id);

    if (isCompleted) {
      completedList = completedList.filter(lId => lId !== activeLesson.id);
    } else {
      completedList.push(activeLesson.id);
    }

    try {
      const res = await api.updateProgress(enrollment.id, completedList);
      if (res.data.success) {
        setEnrollment(res.data.data);
        showToast(isCompleted ? 'Lesson marked incomplete' : 'Lesson completed! Keep up the momentum! 🔥');
      }
    } catch (error) {
      console.error("Error updating lesson progress", error);
    }
  };

  const handlePrevLesson = () => {
    if (lessonIndex > 0 && course.lessons) {
      const prevIdx = lessonIndex - 1;
      setLessonIndex(prevIdx);
      setActiveLesson(course.lessons[prevIdx]);
    }
  };

  const handleNextLesson = () => {
    if (course.lessons && lessonIndex < course.lessons.length - 1) {
      const nextIdx = lessonIndex + 1;
      setLessonIndex(nextIdx);
      setActiveLesson(course.lessons[nextIdx]);
    }
  };

  if (loading) {
    return (
      <div style={styles.centerContainer}>
        <div className="spinner"></div>
        <p style={{ marginTop: '12px' }}>Loading course syllabus details...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-secondary)' }}>Course Syllabus Not Found</h2>
        <Link to="/courses" className="btn btn-secondary" style={{ marginTop: '16px' }}>Back to Course Catalog</Link>
      </div>
    );
  }

  const isLessonFinished = (lessonId) => {
    return enrollment && enrollment.completedLessons.includes(lessonId);
  };

  return (
    <div style={{ padding: '40px 0', position: 'relative' }}>
      {toastMsg && (
        <div className="toast-container">
          <div className="toast toast-success">
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      <div className="container">
        {/* Banner header */}
        <div className="glass-card" style={styles.banner}>
          <div>
            <span style={styles.categoryBadge}>{course.category}</span>
            <h1 style={styles.bannerTitle}>{course.title}</h1>
            <p style={styles.bannerDesc}>{course.description}</p>
            <div style={styles.bannerMeta}>
              <span>Instructor: <strong>{course.instructor}</strong></span>
              <span>⏱️ {course.duration}</span>
              <span>📚 {course.lessons?.length || 0} Lessons</span>
            </div>
          </div>
          <div style={styles.bannerAction}>
            {enrollment ? (
              <div style={styles.bannerProgressBox}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '8px' }}>
                  <span>Course Progress</span>
                  <strong>{enrollment.progressPercent}%</strong>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: `${enrollment.progressPercent}%` }}></div>
                </div>
                {enrollment.progressPercent >= 100 ? (
                  <span style={styles.certCompleted}>
                    🏆 Syllabus Completed!
                  </span>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginTop: '6px' }}>
                    {enrollment.completedLessons.length} of {course.lessons?.length} lessons completed
                  </span>
                )}
              </div>
            ) : (
              <button onClick={handleEnroll} className="btn btn-primary" style={{ minWidth: '160px' }}>
                Enroll Now
              </button>
            )}
          </div>
        </div>

        {/* Sidebar + content layout */}
        <div style={styles.contentLayout}>
          {/* Sidebar */}
          <div className="glass-card" style={styles.sidebar}>
            <h3 style={styles.sidebarTitle}>Course Lessons</h3>
            <div style={styles.lessonList}>
              {course.lessons && course.lessons.map((les, idx) => (
                <button
                  key={les.id}
                  onClick={() => {
                    setActiveLesson(les);
                    setLessonIndex(idx);
                  }}
                  style={{
                    ...styles.lessonItem,
                    borderColor: activeLesson?.id === les.id ? 'var(--color-orange)' : 'transparent',
                    background: activeLesson?.id === les.id ? 'rgba(242, 140, 56, 0.08)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {isLessonFinished(les.id) ? (
                      <CheckCircle2 size={16} color="#10b981" />
                    ) : (
                      <span style={styles.lessonNum}>{idx + 1}</span>
                    )}
                    <span style={{
                      ...styles.lessonItemText,
                      color: activeLesson?.id === les.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                      fontWeight: activeLesson?.id === les.id ? '700' : '400'
                    }}>{les.title}</span>
                  </div>
                  <ChevronRight size={14} color="var(--text-muted)" />
                </button>
              ))}
            </div>
            
            {enrollment && (
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', marginTop: '16px' }}>
                <Link to={`/quiz/${course.id}`} className="btn btn-outline-blue" style={{ width: '100%', gap: '8px' }}>
                  <HelpCircle size={16} /> Course Quiz Challenge
                </Link>
              </div>
            )}
          </div>

          {/* Main Lesson Content Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1.5 }}>
            <div className="glass-card" style={styles.lessonMain}>
              {activeLesson ? (
                <div>
                  <div style={styles.lessonMainHeader}>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: '800' }}>{activeLesson.title}</h2>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>⏱️ {activeLesson.duration}</span>
                  </div>
                  
                  {/* Lesson Markdown text details */}
                  <div style={styles.lessonBody}>
                    <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                      {activeLesson.content}
                    </p>
                  </div>

                  {/* Complete button & navigations */}
                  <div style={styles.lessonMainFooter}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={handlePrevLesson} disabled={lessonIndex === 0} className="btn btn-secondary" style={{ padding: '8px 14px' }}>
                        <ArrowLeft size={16} /> Prev
                      </button>
                      <button onClick={handleNextLesson} disabled={!course.lessons || lessonIndex === course.lessons.length - 1} className="btn btn-secondary" style={{ padding: '8px 14px' }}>
                        Next <ArrowRight size={16} />
                      </button>
                    </div>

                    {enrollment && (
                      <button
                        onClick={toggleLessonComplete}
                        className="btn"
                        style={{
                          background: isLessonFinished(activeLesson.id) ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.05)',
                          border: isLessonFinished(activeLesson.id) ? '1px solid #10b981' : '1px solid var(--glass-border)',
                          color: isLessonFinished(activeLesson.id) ? '#10b981' : 'var(--text-primary)',
                          fontSize: '0.9rem',
                          padding: '8px 16px'
                        }}
                      >
                        {isLessonFinished(activeLesson.id) ? 'Completed ✓' : 'Mark as Complete'}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p>Please select a lesson from the sidebar catalog to begin.</p>
                </div>
              )}
            </div>

            {/* Personal Study Notes */}
            {activeLesson && (
              <div className="glass-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <Notebook size={18} color="var(--color-orange)" />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Your Study Notes (Lesson Auto-Saved)</h3>
                </div>
                <textarea
                  value={personalNotes}
                  onChange={(e) => handleSaveNotes(e.target.value)}
                  placeholder="Draft your thoughts, copy code examples, or summarize concepts here..."
                  style={{ ...styles.notesArea, minHeight: '120px' }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Related courses */}
        {relatedCourses.length > 0 && (
          <div style={{ marginTop: '50px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '20px' }}>Related Courses</h3>
            <div className="grid grid-cols-2" style={{ gap: '20px' }}>
              {relatedCourses.map(c => (
                <div key={c.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>{c.category}</span>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '700', margin: '8px 0' }}>{c.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c.description}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                    <Link to={`/courses/${c.id}`} className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                      View Course
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  centerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '100px 0',
  },
  banner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '30px',
    padding: '32px',
    marginBottom: '32px',
    background: 'linear-gradient(135deg, rgba(12, 17, 34, 0.95) 0%, rgba(5, 8, 17, 0.95) 100%)',
    flexWrap: 'wrap',
  },
  categoryBadge: {
    fontSize: '0.75rem',
    fontWeight: '700',
    background: 'rgba(0,180,216,0.1)',
    color: 'var(--color-blue)',
    padding: '4px 10px',
    borderRadius: '12px',
    border: '1px solid rgba(0,180,216,0.2)',
  },
  bannerTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    margin: '12px 0 8px 0',
  },
  bannerDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    maxWidth: '700px',
    marginBottom: '16px',
  },
  bannerMeta: {
    display: 'flex',
    gap: '20px',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    flexWrap: 'wrap',
  },
  bannerAction: {
    minWidth: '220px',
  },
  bannerProgressBox: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '16px',
    borderRadius: '12px',
  },
  certCompleted: {
    display: 'block',
    fontSize: '0.8rem',
    color: '#10b981',
    fontWeight: '700',
    marginTop: '8px',
    textAlign: 'center',
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '4px',
    borderRadius: '4px',
  },
  contentLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '30px',
    alignItems: 'start',
  },
  sidebar: {
    padding: '20px',
  },
  sidebarTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
    marginBottom: '14px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    paddingBottom: '10px',
  },
  lessonList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    maxHeight: '400px',
    overflowY: 'auto',
    paddingRight: '6px',
  },
  lessonItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid transparent',
    background: 'transparent',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    transition: 'all 0.2s ease',
  },
  lessonNum: {
    fontSize: '0.75rem',
    background: 'rgba(255,255,255,0.05)',
    color: 'var(--text-muted)',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  lessonItemText: {
    fontSize: '0.85rem',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '180px',
  },
  lessonMain: {
    padding: '30px',
  },
  lessonMainHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    paddingBottom: '16px',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '10px',
  },
  lessonBody: {
    minHeight: '200px',
  },
  lessonMainFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '20px',
    marginTop: '30px',
  },
  notesArea: {
    width: '100%',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '8px',
    padding: '12px',
    fontFamily: 'var(--font-sans)',
    outline: 'none',
    resize: 'vertical',
  }
};

// Add responsive code details adjustments
const detailsMedia = `
  @media (max-width: 900px) {
    [style*="contentLayout"] {
      grid-template-columns: 1fr !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = detailsMedia;
  document.head.appendChild(styleSheet);
}

export default CourseDetails;
