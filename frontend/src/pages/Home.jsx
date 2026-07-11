import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Award, Zap, Code, ShieldCheck, Star } from 'lucide-react';
import CodePlayground from '../components/CodePlayground';
import { api } from '../services/api';

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);

  useEffect(() => {
    api.getCourses()
      .then(res => {
        if (res.data.success) {
          // Take first 3 courses
          setFeaturedCourses(res.data.data.slice(0, 3));
        }
      })
      .catch(err => console.error("Error loading courses for homepage", err));
  }, []);

  return (
    <div style={styles.page}>
      {/* Background blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div className="container" style={styles.heroContainer}>
          <h1 style={styles.heroTitle}>
            Master Java <span className="gradient-text">From Zero to Expert</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Learn Java step by step, practice code in our live compiler, complete challenging quizzes, and build portfolio-grade projects.
          </p>
          <div style={styles.heroButtons}>
            <Link to="/courses" className="btn btn-primary">
              Start Learning <ArrowRight size={16} />
            </Link>
            <Link to="/roadmap" className="btn btn-secondary">
              Explore Roadmap
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <div className="container">
          <div className="grid grid-cols-4" style={{ gap: '20px' }}>
            <div className="glass-card text-center" style={styles.statCard}>
              <h3 style={styles.statNumber}>120+</h3>
              <p style={styles.statLabel}>Java Topics</p>
            </div>
            <div className="glass-card text-center" style={styles.statCard}>
              <h3 style={styles.statNumber}>8</h3>
              <p style={styles.statLabel}>Learning Courses</p>
            </div>
            <div className="glass-card text-center" style={styles.statCard}>
              <h3 style={styles.statNumber}>12</h3>
              <p style={styles.statLabel}>Guided Projects</p>
            </div>
            <div className="glass-card text-center" style={styles.statCard}>
              <h3 style={styles.statNumber}>50K+</h3>
              <p style={styles.statLabel}>Enrolled Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Code Playground preview */}
      <section style={styles.section}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={styles.sectionTitle}>Write Code, See <span className="gradient-text-blue">Real-Time Output</span></h2>
            <p style={styles.sectionSubtitle}>No compilers to install on your computer. Start practicing Java concepts instantly in the browser.</p>
          </div>
          <div className="glass-card" style={{ padding: '24px' }}>
            <CodePlayground />
          </div>
        </div>
      </section>

      {/* Roadmap Overview */}
      <section style={styles.section}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={styles.sectionTitle}>Java Learning Path</h2>
            <p style={styles.sectionSubtitle}>Our connected structured curriculum takes you step-by-step through all industry skill levels.</p>
          </div>
          
          <div className="grid grid-cols-4" style={{ gap: '20px' }}>
            <div className="glass-card" style={styles.roadmapCard}>
              <span style={styles.roadmapTag}>Step 1</span>
              <h4 style={styles.roadmapHeading}>Beginner Java</h4>
              <p style={styles.roadmapDesc}>Syntax, JVM, variables, variables types, operators, conditionals, and Scanner input.</p>
            </div>
            <div className="glass-card" style={styles.roadmapCard}>
              <span style={styles.roadmapTag}>Step 2</span>
              <h4 style={styles.roadmapHeading}>Object Oriented</h4>
              <p style={styles.roadmapDesc}>Classes, inheritance, polymorphism, encapsulation, interfaces, and abstractions.</p>
            </div>
            <div className="glass-card" style={styles.roadmapCard}>
              <span style={styles.roadmapTag}>Step 3</span>
              <h4 style={styles.roadmapHeading}>Advanced Concepts</h4>
              <p style={styles.roadmapDesc}>Multithreading, exception handles, collections, Stream API, Lambda, and JDBC.</p>
            </div>
            <div className="glass-card" style={styles.roadmapCard}>
              <span style={styles.roadmapTag}>Step 4</span>
              <h4 style={styles.roadmapHeading}>Enterprise & API</h4>
              <p style={styles.roadmapDesc}>Spring Boot, Restful APIs, Hibernate, Docker setups, and cloud hosting workflows.</p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link to="/roadmap" className="btn btn-secondary">
              View Detailed Interactive Roadmap <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section style={styles.section}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={styles.sectionTitle}>Featured Courses</h2>
            <p style={styles.sectionSubtitle}>Get started with these premium interactive courses taught by experts.</p>
          </div>
          
          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
            {featuredCourses.map(course => (
              <div key={course.id} className="glass-card" style={styles.courseCard}>
                <div style={styles.courseHeader}>
                  <span style={styles.courseCategory}>{course.category}</span>
                  <span style={{
                    ...styles.courseLevel,
                    borderColor: course.difficulty === 'Beginner' ? 'var(--color-blue)' : 'var(--color-orange)',
                    color: course.difficulty === 'Beginner' ? 'var(--color-blue)' : 'var(--color-orange)',
                  }}>
                    {course.difficulty}
                  </span>
                </div>
                <h3 style={styles.courseTitle}>{course.title}</h3>
                <p style={styles.courseDesc}>{course.description}</p>
                <div style={styles.courseMeta}>
                  <span>⏱️ {course.duration}</span>
                  <span>📚 {course.lessons?.length || 0} Lessons</span>
                </div>
                <div style={styles.courseFooter}>
                  <Link to={`/courses/${course.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn Java */}
      <section style={styles.whyJavaSection}>
        <div className="container" style={styles.whyContainer}>
          <div style={styles.whyLeft}>
            <h2 style={styles.sectionTitle}>Why Master <span className="gradient-text">Java?</span></h2>
            <p style={{ color: 'var(--text-secondary)', margin: '20px 0', fontSize: '1.05rem' }}>
              Java is the backbone of most large-scale enterprise systems, android mobile apps, and financial services worldwide. Mastering Java opens high-paying software engineering positions globally.
            </p>
            <div style={styles.featuresList}>
              <div style={styles.featureItem}>
                <Zap size={18} color="var(--color-orange)" />
                <div>
                  <h4 style={styles.featureItemTitle}>High Demand & Salary</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Over 8 million Java engineers worldwide with excellent high salary scopes.</p>
                </div>
              </div>
              <div style={styles.featureItem}>
                <ShieldCheck size={18} color="var(--color-blue)" />
                <div>
                  <h4 style={styles.featureItemTitle}>Write Once, Run Anywhere</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Fully cross-platform executions across servers, computers, mobiles, and embedded environments.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div style={styles.whyRight}>
            <div className="glass-card gradient-border-orange" style={{ padding: '30px' }}>
              <div style={styles.codeSnippetHeader}>
                <Code size={18} color="var(--color-orange)" />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Java OOP Principle</span>
              </div>
              <pre style={styles.codeSnippet}>
{`public class JavaVerse {
    private String name = "Java Platform";
    private int difficulty = 100;

    public void displayStatus() {
        System.out.println("Status: Active");
        System.out.println("Goal: Infinite Coding!");
    }
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={styles.section}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={styles.sectionTitle}>What Our Students Say</h2>
            <p style={styles.sectionSubtitle}>Join thousands of students who have completed our courses and secured top development jobs.</p>
          </div>
          
          <div className="grid grid-cols-3" style={{ gap: '20px' }}>
            <div className="glass-card" style={styles.testimonialCard}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-orange)" color="var(--color-orange)" />)}
              </div>
              <p style={styles.testimonialText}>
                "The structured roadmap in JavaVerse helped me transition from a mechanical engineer to a backend Java developer. The quizzes were super challenging!"
              </p>
              <div style={styles.studentInfo}>
                <h5 style={styles.studentName}>Aniket Sharma</h5>
                <span style={styles.studentRole}>Software Engineer at Capgemini</span>
              </div>
            </div>
            
            <div className="glass-card" style={styles.testimonialCard}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-orange)" color="var(--color-orange)" />)}
              </div>
              <p style={styles.testimonialText}>
                "This platform is awesome. Having the code practice editor right beside the lessons was a game-changer. I finally understood Java multithreading!"
              </p>
              <div style={styles.studentInfo}>
                <h5 style={styles.studentName}>Divya Pillai</h5>
                <span style={styles.studentRole}>Android App Specialist</span>
              </div>
            </div>

            <div className="glass-card" style={styles.testimonialCard}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--color-orange)" color="var(--color-orange)" />)}
              </div>
              <p style={styles.testimonialText}>
                "Loved the Spring Boot projects. They are real-world APIs, not just dummy CLI apps. The portfolio projects helped me crack my technical interview."
              </p>
              <div style={styles.studentInfo}>
                <h5 style={styles.studentName}>Kunal Sen</h5>
                <span style={styles.studentRole}>Junior Backend Architect</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    paddingBottom: '80px',
    position: 'relative',
  },
  heroSection: {
    padding: '80px 0 40px 0',
    position: 'relative',
    zIndex: 1,
  },
  heroContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    lineHeight: '1.2',
    letterSpacing: '-1px',
    marginBottom: '20px',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    color: 'var(--text-secondary)',
    maxWidth: '700px',
    marginBottom: '32px',
    lineHeight: '1.7',
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  statsSection: {
    padding: '20px 0 40px 0',
  },
  statCard: {
    padding: '24px 16px',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  statNumber: {
    fontSize: '2.25rem',
    fontWeight: '800',
    color: 'var(--color-orange)',
    marginBottom: '6px',
    filter: 'drop-shadow(0 0 10px rgba(242, 140, 56, 0.3))',
  },
  statLabel: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  section: {
    padding: '50px 0',
    position: 'relative',
    zIndex: 1,
  },
  sectionTitle: {
    fontSize: '2.25rem',
    fontWeight: '800',
    marginBottom: '10px',
  },
  sectionSubtitle: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    maxWidth: '650px',
    margin: '0 auto',
  },
  roadmapCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    background: 'rgba(255,255,255,0.02)',
  },
  roadmapTag: {
    alignSelf: 'start',
    fontSize: '0.75rem',
    fontWeight: '700',
    background: 'rgba(0, 180, 216, 0.1)',
    color: 'var(--color-blue)',
    padding: '4px 10px',
    borderRadius: '12px',
    border: '1px solid rgba(0, 180, 216, 0.2)',
  },
  roadmapHeading: {
    fontSize: '1.15rem',
    fontWeight: '700',
  },
  roadmapDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  courseCard: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    justifyContent: 'space-between',
  },
  courseHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  courseCategory: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    background: 'rgba(255,255,255,0.05)',
    padding: '4px 8px',
    borderRadius: '4px',
  },
  courseLevel: {
    fontSize: '0.75rem',
    fontWeight: '700',
    border: '1px solid',
    padding: '3px 8px',
    borderRadius: '12px',
  },
  courseTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '10px',
  },
  courseDesc: {
    fontSize: '0.88rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginBottom: '20px',
  },
  courseMeta: {
    display: 'flex',
    gap: '16px',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginBottom: '20px',
  },
  courseFooter: {
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '16px',
  },
  whyJavaSection: {
    padding: '60px 0',
  },
  whyContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
    alignItems: 'center',
  },
  whyLeft: {
    display: 'flex',
    flexDirection: 'column',
  },
  featuresList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '10px',
  },
  featureItem: {
    display: 'flex',
    gap: '16px',
    alignItems: 'start',
  },
  featureItemTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '4px',
  },
  whyRight: {},
  codeSnippetHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    paddingBottom: '12px',
    marginBottom: '12px',
  },
  codeSnippet: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    color: '#9cdcfe',
    whiteSpace: 'pre-wrap',
    lineHeight: '1.5',
  },
  testimonialCard: {
    background: 'rgba(255,255,255,0.01)',
  },
  testimonialText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    fontStyle: 'italic',
    marginBottom: '20px',
  },
  studentInfo: {
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '12px',
  },
  studentName: {
    fontSize: '0.95rem',
    fontWeight: '700',
  },
  studentRole: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
  }
};

// Add responsiveness styling overrides for Homepage
const homeMedia = `
  @media (max-width: 900px) {
    [style*="heroTitle"] {
      font-size: 2.2rem !important;
    }
    [style*="whyContainer"] {
      grid-template-columns: 1fr !important;
      gap: 30px !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = homeMedia;
  document.head.appendChild(styleSheet);
}

export default Home;
