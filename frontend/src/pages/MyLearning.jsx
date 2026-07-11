import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Flame, Compass, CheckCircle, ChevronRight, FileText, Gift } from 'lucide-react';
import { api } from '../services/api';

const BADGES = [
  { id: 'badge-1', name: 'Java Initiate', desc: 'Enrolled in your first JavaVerse course.', icon: '🌱', req: 'Enroll in 1 course' },
  { id: 'badge-2', name: 'Method Maker', desc: 'Completed at least 5 lessons.', icon: '⚡', req: '5 completed lessons' },
  { id: 'badge-3', name: 'OOP Champion', desc: 'Completed the Object-Oriented Course.', icon: '🏛️', req: 'OOP course progress 100%' },
  { id: 'badge-4', name: 'Java Master', desc: 'Completed all core Java courses.', icon: '👑', req: '3 courses at 100%' }
];

const MyLearning = ({ streak = 3, updateBadgesCount }) => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);
  const studentId = 'student-1'; // Mock static student

  const handlePrintCertificate = (courseTitle, certId) => {
    const studentName = localStorage.getItem('jv_profile_name') || 'Alex Mercer';
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>JavaVerse Certificate - ${courseTitle}</title>
          <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
          <style>
            @media print {
              body {
                background: #ffffff !important;
                color: #000000 !important;
                margin: 0;
                padding: 0;
              }
              .cert-border {
                border: 20px double #d4af37 !important;
                background: #ffffff !important;
                color: #000000 !important;
                box-shadow: none !important;
              }
              .seal {
                border-color: #000000 !important;
              }
            }
            body {
              background: #050811;
              color: #f8f9fa;
              font-family: 'Outfit', sans-serif;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              margin: 0;
              padding: 20px;
              box-sizing: border-box;
            }
            .cert-border {
              border: 15px double #f28c38;
              background: #0c1122;
              padding: 50px 60px;
              width: 100%;
              max-width: 850px;
              height: 550px;
              box-sizing: border-box;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              align-items: center;
              text-align: center;
              box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
              position: relative;
            }
            .header-accent {
              font-size: 1.1rem;
              font-weight: 700;
              color: #f28c38;
              letter-spacing: 4px;
              text-transform: uppercase;
            }
            .title {
              font-size: 2.8rem;
              font-weight: 800;
              margin: 10px 0;
              letter-spacing: 1px;
            }
            .certify-text {
              font-size: 1rem;
              color: #a0aec0;
              margin: 5px 0;
            }
            .name {
              font-size: 2.5rem;
              font-weight: 800;
              color: #ffffff;
              margin: 15px 0;
              border-bottom: 2px solid rgba(255,255,255,0.1);
              padding-bottom: 5px;
              min-width: 300px;
            }
            .course {
              font-size: 1.6rem;
              font-weight: 700;
              color: #00b4d8;
              margin: 10px 0;
            }
            .footer-row {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              width: 100%;
              margin-top: 30px;
            }
            .footer-col {
              display: flex;
              flex-direction: column;
              align-items: center;
              font-size: 0.85rem;
              color: #a0aec0;
            }
            .signature-line {
              width: 150px;
              border-top: 1px solid rgba(255,255,255,0.2);
              margin-bottom: 6px;
            }
            .seal {
              width: 70px;
              height: 70px;
              border-radius: 50%;
              border: 3px double #f28c38;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 800;
              font-size: 0.65rem;
              color: #f28c38;
              text-transform: uppercase;
              transform: rotate(-10deg);
            }
          </style>
        </head>
        <body>
          <div class="cert-border">
            <div class="header-accent">JavaVerse Platform</div>
            <div class="title">Certificate of Completion</div>
            <div class="certify-text">This is proudly presented to</div>
            <div class="name">${studentName}</div>
            <div class="certify-text">for successfully completing all lessons and requirements for</div>
            <div class="course">${courseTitle}</div>
            
            <div class="footer-row">
              <div class="footer-col">
                <div class="signature-line"></div>
                <span>Course Director</span>
              </div>
              <div class="seal">
                JavaVerse<br/>Verified
              </div>
              <div class="footer-col">
                <span style="font-weight:600; color:#ffffff; margin-bottom:4px;">${certId}</span>
                <span>Verification Code</span>
              </div>
            </div>
          </div>
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 300);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  useEffect(() => {
    loadLearningData();
  }, []);

  const loadLearningData = async () => {
    try {
      setLoading(true);
      const res = await api.getEnrollments(studentId);
      if (res.data.success) {
        setEnrollments(res.data.data);
      }
    } catch (error) {
      console.error("Error loading MyLearning progress data", error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const totalEnrolled = enrollments.length;
  const completedLessonsCount = enrollments.reduce((acc, curr) => acc + curr.completedLessons.length, 0);
  const completedCourses = enrollments.filter(e => e.progressPercent >= 100);
  
  // Badge unlock checker
  const unlockedBadges = BADGES.filter(badge => {
    if (badge.id === 'badge-1') return totalEnrolled >= 1;
    if (badge.id === 'badge-2') return completedLessonsCount >= 5;
    if (badge.id === 'badge-3') {
      const oopEnroll = enrollments.find(e => e.courseId === 'course-3');
      return oopEnroll && oopEnroll.progressPercent >= 100;
    }
    if (badge.id === 'badge-4') return completedCourses.length >= 3;
    return false;
  });

  // Sync badges count back to App.jsx state so navbar updates
  useEffect(() => {
    if (updateBadgesCount) {
      updateBadgesCount(unlockedBadges.length);
    }
  }, [unlockedBadges.length, updateBadgesCount]);

  if (loading) {
    return (
      <div style={styles.centerContainer}>
        <div className="spinner"></div>
        <p style={{ marginTop: '12px' }}>Loading learning dashboard...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="container">
        {/* Dashboard Banner */}
        <div className="glass-card" style={styles.dashBanner}>
          <div style={styles.dashBannerLeft}>
            <span style={{ color: 'var(--color-orange)', fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase' }}>
              Student Dashboard
            </span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '6px' }}>My Learning Space</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              Track your learning records, continue active courses, review badge collections, and inspect certificates.
            </p>
          </div>
          
          <div style={styles.dashStatsGrid}>
            <div style={styles.dashStatCard}>
              <Flame size={24} color="var(--color-orange)" />
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{streak} Days</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Learning Streak</p>
              </div>
            </div>
            <div style={styles.dashStatCard}>
              <BookOpen size={24} color="var(--color-blue)" />
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{completedLessonsCount}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Lessons Done</p>
              </div>
            </div>
            <div style={styles.dashStatCard}>
              <Award size={24} color="var(--color-purple)" />
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: '800' }}>{unlockedBadges.length} / {BADGES.length}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Badges Unlocked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Main Grid */}
        <div style={styles.dashboardLayout}>
          {/* Active Courses */}
          <div style={{ flex: 2 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px' }}>Active Courses</h2>
            
            {totalEnrolled === 0 ? (
              <div className="glass-card text-center" style={{ padding: '50px 20px' }}>
                <Compass size={40} color="var(--text-muted)" style={{ marginBottom: '12px' }} />
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>No Active Enrollments</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>Explore courses and start your coding journey.</p>
                <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {enrollments.map(enroll => (
                  <div key={enroll.id} className="glass-card" style={styles.learningCard}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={styles.courseDiff}>{enroll.difficulty}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Enrolled</span>
                      </div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '12px' }}>{enroll.courseTitle}</h3>
                      
                      {/* Progress slider bar */}
                      <div style={styles.progressBox}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '6px' }}>
                          <span>Course Completion</span>
                          <strong>{enroll.progressPercent}%</strong>
                        </div>
                        <div className="progress-bar-container">
                          <div className="progress-bar-fill" style={{ width: `${enroll.progressPercent}%` }}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div style={styles.learningCardAction}>
                      <Link to={`/courses/${enroll.courseId}`} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.88rem' }}>
                        Continue Lesson <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Certificate Section */}
            {completedCourses.length > 0 && (
              <div style={{ marginTop: '40px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px' }}>Earned Certificates</h2>
                <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                  {completedCourses.map(c => {
                    const certId = `JV-${c.id.slice(6, 12).toUpperCase()}`;
                    return (
                      <div key={c.id} className="glass-card" style={{ ...styles.certCard, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '200px' }}>
                          <FileText size={40} color="#10b981" style={{ flexShrink: 0 }} />
                          <div>
                            <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>Certificate of Completion</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{c.courseTitle}</p>
                            <span style={styles.certBadge}>Verified ID: {certId}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setSelectedCert({ title: c.courseTitle, certId })}
                          className="btn btn-outline-blue"
                          style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                        >
                          View & Download
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Badges Collection Sidebar */}
          <div style={{ flex: 1.1 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px' }}>Achievement Badges</h2>
            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {BADGES.map(badge => {
                const isUnlocked = unlockedBadges.some(b => b.id === badge.id);
                return (
                  <div
                    key={badge.id}
                    style={{
                      ...styles.badgeItem,
                      opacity: isUnlocked ? 1 : 0.45,
                      borderColor: isUnlocked ? 'rgba(242, 140, 56, 0.3)' : 'var(--glass-border)',
                      boxShadow: isUnlocked ? '0 0 10px rgba(242, 140, 56, 0.1)' : 'none'
                    }}
                  >
                    <span style={styles.badgeIcon}>{badge.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: isUnlocked ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                          {badge.name}
                        </h4>
                        {!isUnlocked && <span style={styles.badgeReq}>Locked</span>}
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '3px' }}>{badge.desc}</p>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                        Requires: {badge.req}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>Certificate Preview</h3>
              <button onClick={() => setSelectedCert(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem' }}>✕ Close</button>
            </div>
            
            <div style={{ padding: '30px', background: '#02040a', display: 'flex', justifyContent: 'center' }}>
              <div style={{
                border: '8px double #f28c38',
                background: '#0c1122',
                padding: '30px 40px',
                width: '100%',
                maxWidth: '600px',
                minHeight: '360px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'center',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                color: '#f8f9fa'
              }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--color-orange)', letterSpacing: '2px', textTransform: 'uppercase' }}>
                  JavaVerse Platform
                </span>
                <h2 style={{ fontSize: '1.7rem', fontWeight: '800', margin: '8px 0', color: '#ffffff' }}>Certificate of Completion</h2>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>This is proudly presented to</span>
                <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-primary)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px', minWidth: '200px', margin: '8px 0' }}>
                  {localStorage.getItem('jv_profile_name') || 'Alex Mercer'}
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>for successfully completing the course syllabus of</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-blue)', margin: '6px 0' }}>
                  {selectedCert.title}
                </h4>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginTop: '20px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '100px', borderTop: '1px solid rgba(255,255,255,0.1)', marginBottom: '4px' }}></div>
                    <span>Course Director</span>
                  </div>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    border: '2px double #f28c38',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '800',
                    fontSize: '0.5rem',
                    color: 'var(--color-orange)',
                    textTransform: 'uppercase',
                    transform: 'rotate(-10deg)'
                  }}>
                    Verified
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontWeight: '700', color: '#ffffff', marginBottom: '2px' }}>{selectedCert.certId}</span>
                    <span>Verification ID</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setSelectedCert(null)} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                Cancel
              </button>
              <button
                onClick={() => handlePrintCertificate(selectedCert.title, selectedCert.certId)}
                className="btn btn-primary"
                style={{ padding: '8px 20px', fontSize: '0.88rem' }}
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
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
  dashBanner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '30px',
    padding: '30px',
    marginBottom: '40px',
    background: 'linear-gradient(135deg, rgba(12, 17, 34, 0.95) 0%, rgba(19, 26, 53, 0.5) 100%)',
    flexWrap: 'wrap',
  },
  dashBannerLeft: {
    flex: '1 1 400px',
  },
  dashStatsGrid: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  dashStatCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    padding: '12px 20px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    minWidth: '150px',
  },
  dashboardLayout: {
    display: 'flex',
    gap: '30px',
    alignItems: 'start',
  },
  learningCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px',
    gap: '20px',
    background: 'rgba(12, 17, 34, 0.6)',
    flexWrap: 'wrap',
  },
  courseDiff: {
    fontSize: '0.72rem',
    fontWeight: '700',
    color: 'var(--color-blue)',
    background: 'rgba(0,180,216,0.1)',
    padding: '2px 8px',
    borderRadius: '10px',
    border: '1px solid rgba(0,180,216,0.2)',
  },
  progressBox: {
    maxWidth: '500px',
  },
  learningCardAction: {
    minWidth: '150px',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  badgeItem: {
    display: 'flex',
    gap: '14px',
    alignItems: 'center',
    padding: '12px',
    borderRadius: '8px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid var(--glass-border)',
  },
  badgeIcon: {
    fontSize: '2rem',
  },
  badgeReq: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    background: 'rgba(255,255,255,0.05)',
    padding: '1px 6px',
    borderRadius: '4px',
  },
  certCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '20px',
    background: 'rgba(16, 185, 129, 0.03)',
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  certBadge: {
    display: 'inline-block',
    fontSize: '0.72rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-orange)',
    marginTop: '6px',
  }
};

// Add responsive learning page dashboard media queries
const dashMedia = `
  @media (max-width: 900px) {
    [style*="dashboardLayout"] {
      flex-direction: column !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = dashMedia;
  document.head.appendChild(styleSheet);
}

export default MyLearning;
