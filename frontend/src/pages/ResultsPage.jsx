import { useState, useEffect } from 'react';
import { generateFeedback } from '../services/api';
import '../App.css';

export default function ResultsPage({ profile, evaluations, onRestart }) {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('summary');

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const res = await generateFeedback({ profile, evaluations });
      setFeedback(res.data.feedback);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) return (
    <div className="app-container">
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <h2 className="title-gradient pulse-anim" style={{ background: 'none', color: 'var(--cyan-primary)' }}>Compiling Analysis Report...</h2>
        <p className="subtitle">Evaluating performance metrics</p>
      </div>
    </div>
  );

  const getScoreColor = (score) => score >= 8 ? 'var(--success)' : score >= 6 ? 'var(--warning)' : 'var(--error)';
  const scoreColor = getScoreColor(feedback.overall_score);

  return (
    <div className="app-container">
      <div className="glass-panel" style={{ maxWidth: '800px', marginTop: '40px', marginBottom: '40px' }}>
        <h1 className="title-gradient" style={{ fontSize: '2.5rem' }}>System Analysis Complete</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '32px', fontFamily: 'var(--font-mono)' }}>Profile: {profile.name}</p>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'baseline', 
            justifyContent: 'center',
            textShadow: `0 0 20px ${scoreColor}`
          }}>
            <span style={{ fontSize: '5rem', fontWeight: 'bold', color: scoreColor, lineHeight: '1' }}>
              {feedback.overall_score}
            </span>
            <span style={{ fontSize: '2rem', color: 'var(--text-muted)', marginLeft: '4px' }}>/10</span>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ 
            background: `rgba(${scoreColor === 'var(--success)' ? '16,185,129' : scoreColor === 'var(--warning)' ? '245,158,11' : '239,68,68'}, 0.1)`, 
            color: scoreColor, 
            border: `1px solid ${scoreColor}`,
            padding: '8px 24px', 
            borderRadius: '24px', 
            fontWeight: 'bold',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            {feedback.performance_level}
          </span>
        </div>

        <p style={{ textAlign: 'center', color: 'var(--text-main)', marginBottom: '40px', fontStyle: 'italic', opacity: 0.9 }}>
          "{feedback.motivational_message}"
        </p>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '12px' }}>
          {['summary', 'questions', 'topics'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`btn-secondary ${tab === t ? 'active' : ''}`}
              style={{ flex: 1, border: 'none', background: tab === t ? 'var(--bg-panel)' : 'transparent', boxShadow: tab === t ? 'var(--shadow-panel)' : 'none' }}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {tab === 'summary' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <h3 style={{ color: 'var(--cyan-primary)', marginTop: '24px', marginBottom: '16px' }}>Core Strengths</h3>
            {feedback.top_strengths?.map((s, i) => (
              <div key={i} style={{ background: 'rgba(16, 185, 129, 0.1)', borderLeft: '3px solid var(--success)', padding: '12px 16px', borderRadius: '0 8px 8px 0', marginBottom: '12px', color: 'var(--text-main)' }}>
                {s}
              </div>
            ))}
            
            <h3 style={{ color: 'var(--warning)', marginTop: '32px', marginBottom: '16px' }}>Optimization Required</h3>
            {feedback.weak_areas?.map((w, i) => (
              <div key={i} style={{ background: 'rgba(245, 158, 11, 0.1)', borderLeft: '3px solid var(--warning)', padding: '12px 16px', borderRadius: '0 8px 8px 0', marginBottom: '12px', color: 'var(--text-main)' }}>
                {w}
              </div>
            ))}
            
            <h3 style={{ color: 'var(--purple-accent)', marginTop: '32px', marginBottom: '16px' }}>Training Directives</h3>
            {feedback.study_recommendations?.map((r, i) => (
              <div key={i} style={{ background: 'rgba(176, 38, 255, 0.1)', borderLeft: '3px solid var(--purple-accent)', padding: '12px 16px', borderRadius: '0 8px 8px 0', marginBottom: '12px', color: 'var(--text-main)' }}>
                {r}
              </div>
            ))}
          </div>
        )}

        {tab === 'questions' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {evaluations.map((e, i) => (
              <div key={i} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--cyan-border)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                <p style={{ fontWeight: '600', marginBottom: '12px', color: 'var(--text-main)', fontSize: '1.1rem' }}>{e.question}</p>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '16px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                  <span style={{ color: getScoreColor(e.evaluation.score) }}>Score: {e.evaluation.score}/10</span>
                  <span style={{ color: 'var(--cyan-primary)' }}>Status: {e.evaluation.correctness}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0, marginBottom: '16px' }}>
                    <strong style={{ color: 'var(--warning)', display: 'block', marginBottom: '4px' }}>Feedback & Improvements:</strong>
                    {e.evaluation.improvements}
                  </p>
                  
                  {(e.evaluation.ideal_answer || e.evaluation.ideal_answer_summary) && (
                    <div style={{ background: 'rgba(0, 229, 255, 0.05)', borderLeft: '3px solid var(--cyan-primary)', padding: '12px', borderRadius: '4px' }}>
                      <p style={{ color: 'var(--cyan-primary)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 'bold', margin: 0 }}>
                        💡 Expected / Ideal Answer
                      </p>
                      <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', margin: 0, lineHeight: '1.5' }}>
                        {e.evaluation.ideal_answer || e.evaluation.ideal_answer_summary}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'topics' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {Object.entries(feedback.topic_performance || {}).map(([topic, score]) => (
              <div key={topic} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <span style={{ width: '120px', fontWeight: '500', color: 'var(--text-main)' }}>{topic}</span>
                <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: '4px', transition: 'width 1s ease',
                    width: `${score * 10}%`,
                    background: getScoreColor(score),
                    boxShadow: `0 0 10px ${getScoreColor(score)}`
                  }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', color: getScoreColor(score), width: '40px', textAlign: 'right' }}>{score}/10</span>
              </div>
            ))}
          </div>
        )}

        <button onClick={onRestart} className="btn-primary" style={{ marginTop: '40px' }}>
          Initialize New Sequence
        </button>
      </div>
    </div>
  );
}