import { useState, useEffect } from 'react';
import { generateQuestions, evaluateAnswer } from '../services/api';
import '../App.css';

export default function InterviewPage({ profile, config, onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds

  useEffect(() => {
    loadQuestions();
  }, []);

  // Timer effect
  useEffect(() => {
    if (loading || evaluating || questions.length === 0) return;

    const timerId = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [loading, evaluating, questions.length, current]);

  // Handle time expiration
  useEffect(() => {
    if (timeLeft === 0 && !evaluating && questions.length > 0) {
      submitAnswer(true);
    }
  }, [timeLeft]);

  const loadQuestions = async () => {
    try {
      const res = await generateQuestions({
        profile,
        difficulty: config?.difficulty || 'medium',
        questionTypes: config?.types || ['technical', 'hr', 'scenario'],
        numQuestions: config?.numQuestions || 10,
      });
      const q = res.data.questions;
      let all = [
        ...(q.technical || []),
        ...(q.hr || []),
        ...(q.scenario || []),
        ...(q.project || []),
      ];
      
      if (config?.numQuestions && all.length > config.numQuestions) {
        all = all.slice(0, config.numQuestions);
      }
      
      setQuestions(all);
    } catch (err) {
      console.error('Error loading questions:', err);
    }
    setLoading(false);
  };

  const submitAnswer = async (isTimeUp = false) => {
    if (!isTimeUp && !answer.trim()) return;
    setEvaluating(true);
    try {
      const q = questions[current];
      const finalAnswer = isTimeUp && !answer.trim() 
        ? "No answer provided within the time limit." 
        : answer;
        
      const res = await evaluateAnswer({
        question: q.question,
        topic: q.topic,
        difficulty: q.difficulty || config?.difficulty || 'medium',
        answer: finalAnswer,
      });
      const newEval = {
        question: q.question,
        topic: q.topic,
        answer: finalAnswer,
        evaluation: res.data.evaluation,
      };
      const updated = [...evaluations, newEval];
      setEvaluations(updated);

      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setAnswer('');
        setTimeLeft(180); // reset timer for next question
      } else {
        onFinish(updated);
      }
    } catch (err) {
      console.error(err);
    }
    setEvaluating(false);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) return (
    <div className="app-container">
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <h2 className="title-gradient pulse-anim" style={{ background: 'none', color: 'var(--cyan-primary)' }}>Generating Matrix Sequence...</h2>
        <p className="subtitle">Synthesizing personalized questions</p>
      </div>
    </div>
  );

  if (questions.length === 0) return (
    <div className="app-container">
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <h2 style={{ color: 'var(--error)' }}>System Error: No questions generated.</h2>
        <p className="subtitle">Please return to configuration and try again.</p>
      </div>
    </div>
  );

  const q = questions[current];
  const progress = (current / questions.length) * 100;

  return (
    <div className="app-container">
      <div className="glass-panel" style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', color: 'var(--cyan-primary)', fontSize: '1.1rem' }}>User: {profile.name}</span>
          <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Node {current + 1} / {questions.length}</span>
        </div>

        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginBottom: '24px', overflow: 'hidden' }}>
          <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--cyan-primary), var(--purple-accent))', width: `${progress}%`, transition: 'width 0.4s ease' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div className="badge">
            {q.topic} • {q.difficulty || config?.difficulty || 'medium'}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', 
            fontWeight: 'bold',
            fontSize: '1.2rem',
            color: timeLeft <= 60 ? 'var(--error)' : 'var(--cyan-primary)',
            textShadow: timeLeft <= 60 ? '0 0 10px rgba(239,68,68,0.5)' : 'none',
            transition: 'color 0.3s ease'
          }}>
            ⏱ {formatTime(timeLeft)}
          </div>
        </div>

        <h2 
          style={{ 
            fontSize: '1.4rem', 
            color: 'var(--text-main)', 
            marginBottom: '32px', 
            lineHeight: '1.6', 
            fontWeight: '500',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            msUserSelect: 'none'
          }}
          onCopy={(e) => e.preventDefault()}
        >
          {q.question}
        </h2>

        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onPaste={(e) => {
            e.preventDefault();
            alert("Pasting is disabled for the mock interview.");
          }}
          placeholder="Input response stream here..."
          className="input-field"
          rows={6}
          style={{ marginBottom: '24px', resize: 'vertical' }}
        />

        <button
          onClick={() => submitAnswer(false)}
          disabled={evaluating || (!answer.trim() && timeLeft > 0)}
          className={`btn-primary ${evaluating ? 'pulse-anim' : ''}`}
        >
          {evaluating ? 'Processing Data...' :
            current + 1 === questions.length ? 'Finalize Sequence' : 'Submit & Proceed'}
        </button>
      </div>
    </div>
  );
}