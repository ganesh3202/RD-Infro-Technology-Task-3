import React, { useEffect, useState } from 'react';
import { FolderGit, Settings, Layers, Code, Play, X, Filter } from 'lucide-react';
import { api } from '../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [diffFilter, setDiffFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null); // Active project for modal

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await api.getProjects();
      if (res.data.success) {
        setProjects(res.data.data);
      }
    } catch (error) {
      console.error("Error fetching projects list", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = projects.filter(proj => {
    return diffFilter === 'All' || proj.difficulty === diffFilter;
  });

  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>
            Java Portfolio <span className="gradient-text">Projects</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
            Build and deploy portfolio-grade Java applications. Open setup guides and inspect files.
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={styles.filterTabs}>
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map(diff => (
            <button
              key={diff}
              onClick={() => setDiffFilter(diff)}
              style={{
                ...styles.tabBtn,
                background: diffFilter === diff ? 'var(--color-orange)' : 'rgba(255, 255, 255, 0.03)',
                borderColor: diffFilter === diff ? 'var(--color-orange)' : 'var(--glass-border)'
              }}
            >
              {diff === 'All' ? 'All Difficulties' : `${diff} Projects`}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div style={styles.centerContainer}>
            <div className="spinner"></div>
            <p style={{ marginTop: '12px' }}>Loading project guides...</p>
          </div>
        ) : (
          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
            {filteredProjects.map(proj => (
              <div key={proj.id} className="glass-card" style={styles.projCard}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <FolderGit size={22} color="var(--color-orange)" />
                    <span style={{
                      ...styles.diffBadge,
                      borderColor: proj.difficulty === 'Beginner' ? 'var(--color-blue)' : proj.difficulty === 'Intermediate' ? 'var(--color-orange)' : '#f72585',
                      color: proj.difficulty === 'Beginner' ? 'var(--color-blue)' : proj.difficulty === 'Intermediate' ? 'var(--color-orange)' : '#f72585'
                    }}>
                      {proj.difficulty}
                    </span>
                  </div>

                  <h3 style={styles.projTitle}>{proj.title}</h3>
                  <p style={styles.projDesc}>{proj.description}</p>

                  <div style={{ margin: '14px 0' }}>
                    <h5 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Key Features:</h5>
                    <ul style={styles.featuresList}>
                      {proj.features.slice(0, 3).map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  {/* Tech stack tags */}
                  <div style={styles.techStack}>
                    {proj.technologies.map((t, idx) => (
                      <span key={idx} style={styles.techTag}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="btn btn-secondary"
                    style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
                  >
                    View Project Guide
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Details Modal */}
        {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px' }}>
              <div style={styles.modalHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FolderGit size={20} color="var(--color-orange)" />
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>{selectedProject.title}</h3>
                </div>
                <button onClick={() => setSelectedProject(null)} style={styles.closeBtn}>
                  <X size={18} />
                </button>
              </div>

              <div style={styles.modalBody}>
                <div style={{ marginBottom: '16px' }}>
                  <span style={styles.diffBadge}>{selectedProject.difficulty} Level</span>
                  <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>{selectedProject.description}</p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h4 style={styles.modalSectionTitle}>Detailed Core Features</h4>
                  <ul style={styles.modalFeaturesList}>
                    {selectedProject.features.map((f, idx) => (
                      <li key={idx}>✅ {f}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h4 style={styles.modalSectionTitle}>Architecture & Technologies</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                    {selectedProject.technologies.map((t, idx) => (
                      <span key={idx} style={styles.techTag}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={styles.setupGuideBox}>
                  <h4 style={{ ...styles.modalSectionTitle, color: 'var(--color-orange)' }}>🚀 Setup & Execution Guide</h4>
                  <pre style={styles.setupConsole}>
{`# 1. Clone or copy code files to your workspace
# 2. Open project in IntelliJ IDEA, Eclipse, or VS Code
# 3. Make sure JDK 17+ is installed and configured

# Compile instructions:
javac Main.java

# Run code command:
java Main`}
                  </pre>
                </div>
              </div>

              <div style={styles.modalFooter}>
                <button onClick={() => setSelectedProject(null)} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                  Close Guide
                </button>
              </div>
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
    padding: '80px 0',
  },
  filterTabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  tabBtn: {
    padding: '10px 18px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    border: '1px solid',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  projCard: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    justifyContent: 'space-between',
  },
  diffBadge: {
    fontSize: '0.72rem',
    fontWeight: '700',
    border: '1px solid',
    padding: '2px 8px',
    borderRadius: '10px',
  },
  projTitle: {
    fontSize: '1.2rem',
    fontWeight: '700',
    marginBottom: '8px',
  },
  projDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginBottom: '12px',
  },
  featuresList: {
    listStyleType: 'disc',
    paddingLeft: '16px',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  techStack: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    margin: '16px 0',
  },
  techTag: {
    fontSize: '0.72rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.05)',
    color: 'var(--text-secondary)',
    padding: '3px 8px',
    borderRadius: '4px',
  },
  modalHeader: {
    padding: '20px',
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
  },
  modalBody: {
    padding: '20px',
  },
  modalSectionTitle: {
    fontSize: '0.95rem',
    fontWeight: '700',
    marginBottom: '8px',
  },
  modalFeaturesList: {
    listStyleType: 'none',
    fontSize: '0.88rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  setupGuideBox: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    padding: '16px',
    marginTop: '16px',
  },
  setupConsole: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
    color: '#a5d6ff',
    background: '#040711',
    padding: '12px',
    borderRadius: '6px',
    marginTop: '8px',
    overflowX: 'auto',
  },
  modalFooter: {
    padding: '16px 20px',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    justifyContent: 'flex-end',
  }
};

export default Projects;
