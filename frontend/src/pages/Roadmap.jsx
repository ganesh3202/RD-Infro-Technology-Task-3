import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, PlayCircle, Map, Terminal, Cpu, Database, Server, Settings, FileCode2 } from 'lucide-react';
import { api } from '../services/api';

const ROADMAP_STEPS = [
  {
    id: 'step-1',
    level: 'Beginner Java',
    title: 'Variables, Scanner Input & Basic Setup',
    icon: <Terminal size={24} color="var(--color-orange)" />,
    status: 'completed',
    courseId: 'course-1',
    topics: ['Java Editions JSE/JEE', 'JVM/JRE Architecture', 'Data Types & Casting', 'Conditional Logic & Loops', 'Scanner Keyboard Inputs']
  },
  {
    id: 'step-2',
    level: 'Object-Oriented Programming',
    title: 'Classes, Interfaces & Solid OOP Design',
    icon: <Cpu size={24} color="var(--color-blue)" />,
    status: 'in-progress',
    courseId: 'course-3',
    topics: ['Encapsulation & Access Modifiers', 'Inheritance & polymorphism', 'Abstract Classes vs Interfaces', 'Constructor Overloading', 'Inner & Anonymous Classes']
  },
  {
    id: 'step-3',
    level: 'Intermediate Java',
    title: 'File Handles, Serialization & Collections',
    icon: <Settings size={24} color="var(--color-purple)" />,
    status: 'locked',
    courseId: 'course-4',
    topics: ['try-catch-finally Exception Handler', 'BufferedReader & BufferedWriter', 'Serialization streams', 'ArrayList & LinkedList', 'HashMap Key-Values']
  },
  {
    id: 'step-4',
    level: 'Advanced Java',
    title: 'Multithreading Concurrency & Stream APIs',
    icon: <FileCode2 size={24} color="#f72585" />,
    status: 'locked',
    courseId: 'course-6',
    topics: ['Thread execution lifecycles', 'Locks & synchronization', 'Lambda expressions', 'Stream filter-map pipelines', 'Reflection APIs & Annotations']
  },
  {
    id: 'step-5',
    level: 'JDBC & Database Integrations',
    title: 'Database CRUD Connections & Testing',
    icon: <Database size={24} color="#4cc9f0" />,
    status: 'locked',
    courseId: 'course-7',
    topics: ['DriverManager Connections', 'PreparedStatements parameters', 'SQL transaction commitments', 'Unit testing with JUnit', 'Log4j records']
  },
  {
    id: 'step-6',
    level: 'Spring Boot Framework',
    title: 'REST APIs, ORM Hibernate & Spring Security',
    icon: <Server size={24} color="#70e000" />,
    status: 'locked',
    courseId: 'course-8',
    topics: ['Dependency Injections (DI)', '@RestController mappings', 'Spring Data JPA ORM', 'JWT authentication guards', 'Microservices design patterns']
  },
  {
    id: 'step-7',
    level: 'Java Portfolio Projects',
    title: 'Full-Stack Deployments & Docker',
    icon: <Map size={24} color="#ffd166" />,
    status: 'locked',
    path: '/projects',
    topics: ['Student Management System', 'Spring Boot Student API', 'E-Commerce Backend API', 'Docker image builds', 'CI/CD Pipelines']
  }
];

const Roadmap = () => {
  const [enrollments, setEnrollments] = useState([]);
  const studentId = 'student-1'; // Static mock student ID

  useEffect(() => {
    api.getEnrollments(studentId)
      .then(res => {
        if (res.data.success) {
          setEnrollments(res.data.data);
        }
      })
      .catch(err => console.error("Error loading roadmap enrollment status", err));
  }, []);

  const getStepStatus = (step) => {
    // If the step links to projects catalog, check if they are enrolled in any course as baseline
    if (step.path === '/projects') {
      return enrollments.length > 0 ? 'in-progress' : 'locked';
    }

    // Find if student is enrolled in the course associated with the step
    const enroll = enrollments.find(e => e.courseId === step.courseId);
    if (!enroll) {
      // If course is course-1, make it in-progress by default for new students
      return step.courseId === 'course-1' ? 'in-progress' : 'locked';
    }

    if (enroll.progressPercent >= 100) {
      return 'completed';
    }
    return 'in-progress';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 size={20} color="#10b981" fill="rgba(16, 185, 129, 0.1)" />;
      case 'in-progress':
        return <PlayCircle size={20} color="var(--color-orange)" />;
      default:
        return <Circle size={20} color="var(--text-muted)" />;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return <span style={{ color: '#10b981', fontWeight: '600', fontSize: '0.8rem' }}>Completed</span>;
      case 'in-progress':
        return <span style={{ color: 'var(--color-orange)', fontWeight: '600', fontSize: '0.8rem' }}>Active</span>;
      default:
        return <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Locked</span>;
    }
  };

  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      {/* Background blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="text-center mb-8">
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>
            Java Developer <span className="gradient-text">Roadmap</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '1.1rem' }}>
            Follow our structured learning timeline. Pass quiz challenges and complete lessons to unlock advanced levels!
          </p>
        </div>

        <div className="roadmap-container">
          <div className="roadmap-line"></div>
          
          {ROADMAP_STEPS.map((step, idx) => {
            const currentStatus = getStepStatus(step);
            return (
              <div key={step.id} className="roadmap-step">
                {/* Node Dot / Icon */}
                <div
                  className="roadmap-icon-wrapper"
                  style={{
                    borderColor: currentStatus === 'completed' ? '#10b981' : currentStatus === 'in-progress' ? 'var(--color-orange)' : 'var(--glass-border)',
                    boxShadow: currentStatus === 'completed' ? '0 0 15px rgba(16, 185, 129, 0.3)' : currentStatus === 'in-progress' ? '0 0 15px rgba(242, 140, 56, 0.3)' : 'none'
                  }}
                >
                  {step.icon}
                </div>

                {/* Level Card */}
                <div
                  className="glass-card"
                  style={{
                    flex: 1,
                    borderLeft: currentStatus === 'in-progress' ? '3px solid var(--color-orange)' : currentStatus === 'completed' ? '3px solid #10b981' : '1px solid var(--glass-border)',
                    opacity: currentStatus === 'locked' ? 0.7 : 1
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-blue)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {step.level}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {getStatusIcon(currentStatus)}
                      {getStatusLabel(currentStatus)}
                    </div>
                  </div>
                  
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px' }}>{step.title}</h3>
                  
                  {/* Topic tag lists */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '14px 0' }}>
                    {step.topics.map((t, i) => (
                      <span key={i} style={styles.topicTag}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Navigation CTA */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '14px' }}>
                    {step.path ? (
                      <Link to={step.path} className="btn btn-secondary" style={{ padding: '6px 16px', fontSize: '0.85rem' }}>
                        Browse Projects
                      </Link>
                    ) : currentStatus === 'locked' ? (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'not-allowed' }}>
                        🔒 Enroll in preceding levels first
                      </span>
                    ) : (
                      <Link
                        to={`/courses/${step.courseId}`}
                        className="btn btn-primary"
                        style={{
                          padding: '6px 16px',
                          fontSize: '0.85rem',
                          background: currentStatus === 'completed' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, var(--color-orange) 0%, #ff5e36 100%)',
                          boxShadow: currentStatus === 'completed' ? '0 4px 10px rgba(16, 185, 129, 0.2)' : '0 4px 10px rgba(242, 140, 56, 0.2)'
                        }}
                      >
                        {currentStatus === 'completed' ? 'Review Lessons' : 'Continue Learning'}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const styles = {
  topicTag: {
    fontSize: '0.78rem',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    color: 'var(--text-secondary)',
    padding: '4px 10px',
    borderRadius: '4px',
  }
};

export default Roadmap;
