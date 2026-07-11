import React from 'react';
import CodePlayground from '../components/CodePlayground';
import { Terminal, Award, HelpCircle } from 'lucide-react';

const Practice = () => {
  return (
    <div style={{ padding: '60px 0', position: 'relative' }}>
      <div className="bg-blobs">
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="container">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>
            Java Code <span className="gradient-text">Playground</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '1.1rem' }}>
            Experiment with preloaded templates, practice logic structures, run simulations, and analyze compile results instantly.
          </p>
        </div>

        {/* Practice Grid */}
        <div className="glass-card" style={{ padding: '30px' }}>
          <CodePlayground />
        </div>

        {/* Core Practice Rules Info Cards */}
        <div className="grid grid-cols-3" style={{ gap: '20px', marginTop: '30px' }}>
          <div className="glass-card" style={styles.infoCard}>
            <Terminal size={22} color="var(--color-orange)" style={{ marginBottom: '10px' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px' }}>1. Select Template</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Choose a concept (Variables, Loops, OOP classes, or Stream operations) from the selector column.
            </p>
          </div>
          <div className="glass-card" style={styles.infoCard}>
            <Award size={22} color="var(--color-blue)" style={{ marginBottom: '10px' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px' }}>2. Run Simulation</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Click "Run Code". The editor compiles the lines and runs the bytecode against expected results.
            </p>
          </div>
          <div className="glass-card" style={styles.infoCard}>
            <HelpCircle size={22} color="var(--color-purple)" style={{ marginBottom: '10px' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px' }}>3. View Explanations</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Need help? Expand the hint drawer to read about syntaxes and logical expressions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  infoCard: {
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '20px',
  }
};

export default Practice;
