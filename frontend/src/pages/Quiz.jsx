import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HelpCircle, Clock, CheckCircle2, XCircle, RotateCcw, AlertTriangle, ArrowRight } from 'lucide-react';
import { api } from '../services/api';

const Quiz = () => {
  const { courseId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // idx -> selectedOptionIndex
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds per question
  const [quizFinished, setQuizFinished] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    loadQuizzes();
    return () => clearInterval(timerRef.current);
  }, [courseId]);

  useEffect(() => {
    if (questions.length > 0 && !quizFinished) {
      setTimeLeft(30);
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleNext(true); // Auto-advance on timeout
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [currentIdx, questions, quizFinished]);

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      // If courseId is not specified, use course-1 as default quiz set
      const id = courseId || 'course-1';
      const res = await api.getQuizzes(id);
      if (res.data.success) {
        setQuestions(res.data.data);
      }
    } catch (error) {
      console.error("Error fetching course quizzes", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (optionIdx) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentIdx]: optionIdx
    }));
  };

  const handleNext = (isTimeout = false) => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    clearInterval(timerRef.current);
    setQuizFinished(true);
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setQuizFinished(false);
    setTimeLeft(30);
  };

  if (loading) {
    return (
      <div style={styles.centerContainer}>
        <div className="spinner"></div>
        <p style={{ marginTop: '12px' }}>Preparing quiz questions...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <HelpCircle size={48} color="var(--text-muted)" style={{ marginBottom: '16px' }} />
        <h2 style={{ color: 'var(--text-secondary)' }}>No Quizzes Available</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>This course does not have any quiz questions configured yet.</p>
        <Link to="/courses" className="btn btn-secondary" style={{ marginTop: '16px' }}>Back to Courses</Link>
      </div>
    );
  }

  // Quiz Results Calculations
  const totalQuestions = questions.length;
  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.answer) {
      correctCount++;
    }
  });
  const incorrectCount = totalQuestions - correctCount;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  if (quizFinished) {
    return (
      <div style={{ padding: '60px 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="glass-card text-center" style={{ padding: '40px' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>Quiz <span className="gradient-text">Results</span></h1>
            
            <div style={styles.scoreCircle}>
              <span style={{ fontSize: '3rem', fontWeight: '800', color: scorePercent >= 70 ? '#10b981' : 'var(--color-orange)' }}>
                {scorePercent}%
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Score</span>
            </div>

            <div style={styles.resultsSummary}>
              <div style={{ ...styles.summaryItem, borderColor: '#10b981' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '700', color: '#10b981' }}>{correctCount}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Correct</span>
              </div>
              <div style={{ ...styles.summaryItem, borderColor: '#ef4444' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '700', color: '#ef4444' }}>{incorrectCount}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Incorrect</span>
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', margin: '20px 0', fontSize: '1.05rem' }}>
              {scorePercent >= 70 
                ? '🎉 Excellent work! You passed the topic check!' 
                : '⚠️ We recommend reviewing the lessons and trying again to get a passing grade (70%).'}
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
              <button onClick={handleRetry} className="btn btn-secondary">
                <RotateCcw size={16} /> Retry Quiz
              </button>
              <Link to="/courses" className="btn btn-primary">
                Return to Courses
              </Link>
            </div>
          </div>

          {/* Answers Breakdown */}
          <div style={{ marginTop: '40px' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px' }}>Answer Review</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {questions.map((q, idx) => {
                const userAns = selectedAnswers[idx];
                const isCorrect = userAns === q.answer;
                
                return (
                  <div key={q.id} className="glass-card" style={{ borderLeft: isCorrect ? '4px solid #10b981' : '4px solid #ef4444' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700' }}>Question {idx + 1}: {q.question}</h4>
                      {isCorrect ? (
                        <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: '700' }}>
                          <CheckCircle2 size={16} /> Correct
                        </span>
                      ) : (
                        <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: '700' }}>
                          <XCircle size={16} /> Incorrect
                        </span>
                      )}
                    </div>

                    <div style={styles.reviewOptionsList}>
                      {q.options.map((opt, oIdx) => {
                        let optStyle = styles.reviewOption;
                        if (oIdx === q.answer) {
                          optStyle = { ...optStyle, background: 'rgba(16, 185, 129, 0.1)', borderColor: '#10b981' };
                        } else if (oIdx === userAns) {
                          optStyle = { ...optStyle, background: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' };
                        }
                        return (
                          <div key={oIdx} style={optStyle}>
                            {opt}
                          </div>
                        );
                      })}
                    </div>

                    <div style={styles.explanationBox}>
                      <span style={{ fontWeight: '700', color: 'var(--color-blue)', display: 'block', fontSize: '0.85rem' }}>Explanation:</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{q.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeQuestion = questions[currentIdx];

  return (
    <div style={{ padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        {/* Progress Header */}
        <div style={styles.quizHeader}>
          <span style={{ color: 'var(--text-secondary)' }}>Question <strong>{currentIdx + 1}</strong> of {totalQuestions}</span>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.04)', padding: '6px 14px', borderRadius: '20px' }}>
            <Clock size={16} color={timeLeft <= 10 ? '#ef4444' : 'var(--color-blue)'} />
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '700', color: timeLeft <= 10 ? '#ef4444' : 'var(--text-primary)' }}>
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Quiz Question Card */}
        <div className="glass-card" style={styles.questionCard}>
          <h2 style={styles.questionText}>{activeQuestion.question}</h2>
          
          <div style={styles.optionsList}>
            {activeQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentIdx] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  style={{
                    ...styles.optionBtn,
                    borderColor: isSelected ? 'var(--color-orange)' : 'var(--glass-border)',
                    background: isSelected ? 'rgba(242, 140, 56, 0.1)' : 'rgba(255, 255, 255, 0.02)'
                  }}
                >
                  <span style={{
                    ...styles.optionDot,
                    borderColor: isSelected ? 'var(--color-orange)' : 'var(--text-muted)',
                    background: isSelected ? 'var(--color-orange)' : 'transparent'
                  }}></span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {/* Footer Action */}
          <div style={styles.questionFooter}>
            <button
              onClick={() => handleNext(false)}
              disabled={selectedAnswers[currentIdx] === undefined}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {currentIdx === totalQuestions - 1 ? 'Finish Quiz' : 'Next Question'} <ArrowRight size={14} />
            </button>
          </div>
        </div>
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
  quizHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  questionCard: {
    padding: '32px',
  },
  questionText: {
    fontSize: '1.4rem',
    fontWeight: '700',
    marginBottom: '24px',
    lineHeight: '1.4',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  optionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px',
    border: '1px solid',
    borderRadius: '8px',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
  },
  optionDot: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    border: '2px solid',
    flexShrink: 0,
  },
  questionFooter: {
    marginTop: '30px',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    paddingTop: '20px',
  },
  scoreCircle: {
    width: '130px',
    height: '130px',
    borderRadius: '50%',
    border: '4px solid var(--bg-tertiary)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '30px auto',
  },
  resultsSummary: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    margin: '20px 0',
  },
  summaryItem: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid',
    padding: '10px 20px',
    borderRadius: '8px',
    minWidth: '110px',
  },
  reviewOptionsList: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    margin: '14px 0',
  },
  reviewOption: {
    padding: '10px',
    border: '1px solid var(--glass-border)',
    borderRadius: '6px',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  explanationBox: {
    background: 'rgba(0, 180, 216, 0.05)',
    border: '1px dashed rgba(0, 180, 216, 0.2)',
    padding: '12px',
    borderRadius: '6px',
    marginTop: '10px',
  }
};

// Add responsive quiz styles
const quizMedia = `
  @media (max-width: 640px) {
    [style*="reviewOptionsList"] {
      grid-template-columns: 1fr !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = quizMedia;
  document.head.appendChild(styleSheet);
}

export default Quiz;
