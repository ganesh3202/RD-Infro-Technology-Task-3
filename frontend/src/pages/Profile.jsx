import React, { useEffect, useState } from 'react';
import { User, Mail, Calendar, Flame, BookOpen, Award, Settings, CheckCircle2, X } from 'lucide-react';
import { api } from '../services/api';

const PROFILE_BADGES_DATA = [
  { id: 'badge-1', name: 'Java Initiate', desc: 'Enrolled in your first JavaVerse course.', icon: '🌱' },
  { id: 'badge-2', name: 'Method Maker', desc: 'Completed at least 5 lessons.', icon: '⚡' },
  { id: 'badge-3', name: 'OOP Champion', desc: 'Completed the Object-Oriented Course.', icon: '🏛️' },
  { id: 'badge-4', name: 'Java Master', desc: 'Completed all core Java courses.', icon: '👑' }
];

const Profile = ({ streak = 3 }) => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const studentId = 'student-1'; // Mock static student

  // Profile details stored in localStorage
  const [profile, setProfile] = useState({
    name: 'Alex Mercer',
    email: 'alex.mercer@javaverse.dev',
    joinedDate: 'July 2026'
  });

  useEffect(() => {
    // Load profile from storage
    const savedName = localStorage.getItem('jv_profile_name') || 'Alex Mercer';
    const savedEmail = localStorage.getItem('jv_profile_email') || 'alex.mercer@javaverse.dev';
    setProfile(prev => ({ ...prev, name: savedName, email: savedEmail }));

    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      const res = await api.getEnrollments(studentId);
      if (res.data.success) {
        setEnrollments(res.data.data);
      }
    } catch (error) {
      console.error("Error loading profile enrollments progress", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    localStorage.setItem('jv_profile_name', profile.name);
    localStorage.setItem('jv_profile_email', profile.email);
    setShowSettings(false);
    window.location.reload(); // Refresh to update navbar/stats if applicable
  };

  // Stats aggregate
  const completedLessons = enrollments.reduce((acc, curr) => acc + curr.completedLessons.length, 0);
  const completedCoursesCount = enrollments.filter(e => e.progressPercent >= 100).length;

  const unlockedBadges = PROFILE_BADGES_DATA.filter(badge => {
    if (badge.id === 'badge-1') return enrollments.length >= 1;
    if (badge.id === 'badge-2') return completedLessons >= 5;
    if (badge.id === 'badge-3') {
      const oop = enrollments.find(e => e.courseId === 'course-3');
      return oop && oop.progressPercent >= 100;
    }
    if (badge.id === 'badge-4') return completedCoursesCount >= 3;
    return false;
  });

  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      <div className="bg-blobs">
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="container" style={{ maxWidth: '900px' }}>
        <div style={styles.profileLayout}>
          
          {/* Profile Card Left */}
          <div className="glass-card" style={styles.profileCard}>
            <div style={styles.avatarWrapper}>
              <div style={styles.avatar}>
                <User size={64} color="var(--color-orange)" />
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '16px' }}>{profile.name}</h2>
              <span style={styles.roleBadge}>Student Member</span>
            </div>

            <div style={styles.detailsList}>
              <div style={styles.detailItem}>
                <Mail size={16} color="var(--text-muted)" />
                <span style={styles.detailText}>{profile.email}</span>
              </div>
              <div style={styles.detailItem}>
                <Calendar size={16} color="var(--text-muted)" />
                <span style={styles.detailText}>Joined {profile.joinedDate}</span>
              </div>
            </div>

            <button onClick={() => setShowSettings(true)} className="btn btn-secondary" style={{ width: '100%', marginTop: '20px', gap: '8px' }}>
              <Settings size={16} /> Edit Profile Settings
            </button>
          </div>

          {/* Stats Board Right */}
          <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Stats Summary */}
            <div className="grid grid-cols-3" style={{ gap: '16px' }}>
              <div className="glass-card text-center" style={styles.statsPanel}>
                <Flame size={28} color="var(--color-orange)" style={{ margin: '0 auto 8px auto' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{streak} Days</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Active Streak</p>
              </div>
              <div className="glass-card text-center" style={styles.statsPanel}>
                <BookOpen size={28} color="var(--color-blue)" style={{ margin: '0 auto 8px auto' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{completedLessons}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Lessons Passed</p>
              </div>
              <div className="glass-card text-center" style={styles.statsPanel}>
                <Award size={28} color="var(--color-purple)" style={{ margin: '0 auto 8px auto' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{completedCoursesCount}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Courses Finished</p>
              </div>
            </div>

            {/* Achievements list */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={20} color="var(--color-orange)" /> Unlocked Achievements
              </h3>
              
              {unlockedBadges.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '20px 0' }}>
                  No achievement badges unlocked yet. Start completing lessons to earn badges!
                </p>
              ) : (
                <div style={styles.badgesGrid}>
                  {unlockedBadges.map(badge => (
                    <div key={badge.id} style={styles.badgeCard}>
                      <span style={styles.badgeIcon}>{badge.icon}</span>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '700', marginTop: '6px' }}>{badge.name}</h4>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '3px' }}>{badge.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3>Profile Settings</h3>
              <button onClick={() => setShowSettings(false)} style={styles.closeBtn}><X size={18} /></button>
            </div>
            <form onSubmit={handleSaveSettings} style={{ padding: '20px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="form-input"
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button type="button" onClick={() => setShowSettings(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  profileLayout: {
    display: 'flex',
    gap: '30px',
    alignItems: 'start',
    flexWrap: 'wrap',
  },
  profileCard: {
    flex: '1 1 280px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '30px 20px',
    textAlign: 'center',
  },
  avatarWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px',
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '2px dashed var(--color-orange)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 20px rgba(242, 140, 56, 0.2)',
  },
  roleBadge: {
    fontSize: '0.75rem',
    background: 'rgba(242, 140, 56, 0.1)',
    color: 'var(--color-orange)',
    padding: '4px 10px',
    borderRadius: '12px',
    border: '1px solid rgba(242, 140, 56, 0.2)',
    marginTop: '8px',
    fontWeight: '600',
  },
  detailsList: {
    width: '100%',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    textAlign: 'left',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  detailText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  statsPanel: {
    padding: '20px 10px',
  },
  badgesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
    gap: '16px',
    marginTop: '10px',
  },
  badgeCard: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid var(--glass-border)',
    borderRadius: '8px',
    padding: '16px 12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  badgeIcon: {
    fontSize: '2.5rem',
    filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.1))',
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

export default Profile;
