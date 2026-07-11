import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, BookOpen, Clock, Award, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [enrollingMap, setEnrollingMap] = useState({}); // Track loading state for each course enroll action
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const studentId = 'student-1'; // Mock logged-in student

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const coursesRes = await api.getCourses();
      const enrollRes = await api.getEnrollments(studentId);
      
      if (coursesRes.data.success) {
        setCourses(coursesRes.data.data);
      }
      if (enrollRes.data.success) {
        setEnrollments(enrollRes.data.data);
      }
    } catch (error) {
      console.error("Error fetching courses page data", error);
    } finally {
      setLoading(false);
    }
  };

  const triggerToast = (msg, type = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleEnroll = async (courseId) => {
    try {
      setEnrollingMap(prev => ({ ...prev, [courseId]: true }));
      const res = await api.enroll(studentId, courseId);
      if (res.data.success) {
        triggerToast(`Successfully enrolled in "${res.data.data.courseTitle}"!`);
        // Refresh enrollments list
        const enrollRes = await api.getEnrollments(studentId);
        if (enrollRes.data.success) {
          setEnrollments(enrollRes.data.data);
        }
      }
    } catch (error) {
      console.error("Error enrolling in course", error);
      triggerToast('Failed to enroll. Please try again.', 'error');
    } finally {
      setEnrollingMap(prev => ({ ...prev, [courseId]: false }));
    }
  };

  const getEnrollment = (courseId) => {
    return enrollments.find(e => e.courseId === courseId);
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = levelFilter === 'All' || course.difficulty === levelFilter;
    const matchesCategory = categoryFilter === 'All' || course.category === categoryFilter;
    return matchesSearch && matchesLevel && matchesCategory;
  });

  const categories = ['All', ...new Set(courses.map(c => c.category))];

  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Floating toast notification */}
      {toastMessage && (
        <div className="toast-container">
          <div className={`toast toast-${toastType}`}>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>
            Explore Java <span className="gradient-text">Courses</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
            Search, filter, and enroll in structured courses mapping all 120 key curriculum topics.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="glass-card" style={styles.filterBar}>
          <div style={styles.searchWrapper}>
            <Search size={18} color="var(--text-muted)" style={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search course title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>

          <div style={styles.dropdownsWrapper}>
            <div style={styles.filterSelectGroup}>
              <Filter size={14} color="var(--text-muted)" />
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                style={styles.selectInput}
              >
                <option value="All">All Difficulties</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Professional">Professional</option>
              </select>
            </div>

            <div style={styles.filterSelectGroup}>
              <Filter size={14} color="var(--text-muted)" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={styles.selectInput}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div style={styles.loaderBox}>
            <div style={styles.spinner}></div>
            <p style={{ marginTop: '12px', color: 'var(--text-secondary)' }}>Loading catalog courses...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="glass-card text-center" style={{ padding: '60px 20px' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>No Courses Found</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search query or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
            {filteredCourses.map(course => {
              const enrollment = getEnrollment(course.id);
              const isEnrolled = !!enrollment;
              
              return (
                <div key={course.id} className="glass-card" style={styles.courseCard}>
                  {/* Category and Level Headers */}
                  <div style={styles.cardHeader}>
                    <span style={styles.courseCat}>{course.category}</span>
                    <span style={{
                      ...styles.courseDiff,
                      borderColor: course.difficulty === 'Beginner' ? 'var(--color-blue)' : 'var(--color-orange)',
                      color: course.difficulty === 'Beginner' ? 'var(--color-blue)' : 'var(--color-orange)'
                    }}>
                      {course.difficulty}
                    </span>
                  </div>

                  {/* Body Info */}
                  <h3 style={styles.cardTitle}>{course.title}</h3>
                  <p style={styles.cardDesc}>{course.description}</p>
                  
                  <div style={styles.instructorInfo}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Instructor:</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: '500', marginLeft: '6px' }}>{course.instructor}</span>
                  </div>

                  {/* Meta stats */}
                  <div style={styles.cardMeta}>
                    <div style={styles.metaItem}>
                      <Clock size={14} color="var(--text-muted)" />
                      <span>{course.duration}</span>
                    </div>
                    <div style={styles.metaItem}>
                      <BookOpen size={14} color="var(--text-muted)" />
                      <span>{course.lessons?.length || 0} Lessons</span>
                    </div>
                  </div>

                  {/* Enrolled Progress Bar */}
                  {isEnrolled && (
                    <div style={styles.progressContainer}>
                      <div style={styles.progressText}>
                        <span>Progress</span>
                        <span style={{ fontWeight: '700' }}>{enrollment.progressPercent}%</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar-fill" style={{ width: `${enrollment.progressPercent}%` }}></div>
                      </div>
                    </div>
                  )}

                  {/* Buttons */}
                  <div style={styles.cardActions}>
                    <Link to={`/courses/${course.id}`} className="btn btn-secondary" style={{ flex: 1, fontSize: '0.85rem', padding: '10px' }}>
                      View Details
                    </Link>
                    {isEnrolled ? (
                      <Link to={`/courses/${course.id}`} className="btn btn-primary" style={{ flex: 1, fontSize: '0.85rem', padding: '10px', background: 'linear-gradient(to right, #00b4d8, #9d4edd)' }}>
                        Learn Now
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course.id)}
                        disabled={enrollingMap[course.id]}
                        className="btn btn-primary"
                        style={{ flex: 1, fontSize: '0.85rem', padding: '10px' }}
                      >
                        {enrollingMap[course.id] ? 'Enrolling...' : 'Enroll Course'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  filterBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    padding: '16px 24px',
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    flex: '1 1 350px',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
  },
  searchInput: {
    width: '100%',
    padding: '10px 16px 10px 40px',
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '8px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    outline: 'none',
  },
  dropdownsWrapper: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  filterSelectGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'var(--bg-tertiary)',
    border: '1px solid var(--glass-border)',
    padding: '8px 14px',
    borderRadius: '8px',
  },
  selectInput: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.9rem',
    outline: 'none',
    cursor: 'pointer',
  },
  loaderBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 0',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid var(--bg-tertiary)',
    borderTopColor: 'var(--color-orange)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  courseCard: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    justifyContent: 'space-between',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px',
  },
  courseCat: {
    fontSize: '0.78rem',
    background: 'rgba(255,255,255,0.04)',
    color: 'var(--text-secondary)',
    padding: '4px 8px',
    borderRadius: '4px',
  },
  courseDiff: {
    fontSize: '0.75rem',
    fontWeight: '700',
    border: '1px solid',
    padding: '3px 8px',
    borderRadius: '12px',
  },
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: '700',
    marginBottom: '8px',
  },
  cardDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginBottom: '16px',
  },
  instructorInfo: {
    marginBottom: '14px',
  },
  cardMeta: {
    display: 'flex',
    gap: '16px',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginBottom: '16px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  progressContainer: {
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.03)',
    marginBottom: '16px',
  },
  progressText: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
  },
  cardActions: {
    display: 'flex',
    gap: '10px',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '16px',
    marginTop: 'auto',
  }
};

// Add CSS animations to document head if missing
const courseAnims = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = courseAnims;
  document.head.appendChild(styleSheet);
}

export default Courses;
