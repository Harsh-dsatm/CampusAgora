import { useState } from 'react';
import '../App.css';

export default function ConfigPage({ profile, onStart }) {
  const [role, setRole] = useState(profile.domain || '');
  const [difficulty, setDifficulty] = useState('');
  const [types, setTypes] = useState([]);
  const [numQuestions, setNumQuestions] = useState('');
  const [mode, setMode] = useState('');
  const [error, setError] = useState('');

  const toggleType = (type) => {
    if (types.includes(type)) {
      setTypes(types.filter(t => t !== type));
    } else {
      setTypes([...types, type]);
    }
  };

  const handleStart = () => {
    if (!mode) return setError('Please select an Interview Mode');
    if (!difficulty) return setError('Please select a Difficulty Level');
    if (types.length === 0) return setError('Please select at least one Assessment Module');
    if (!numQuestions) return setError('Please select the Question Count');
    
    setError('');
    onStart({ role, difficulty, types, numQuestions, mode });
  };

  return (
    <div className="app-container">
      <div className="glass-panel">
        <h1 className="title-gradient" style={{ fontSize: '2rem' }}>Configure Parameters</h1>
        <p className="subtitle" style={{ color: '#fff', fontSize: '1.1rem' }}>
          System Identity: <span style={{ color: 'var(--cyan-primary)' }}>{profile.name}</span>
        </p>

        {/* Role */}
        <div style={{ marginBottom: '24px' }}>
          <label className="form-label" style={{ color: 'var(--cyan-primary)', fontWeight: '500', fontSize: '1rem' }}>Target Role Profile</label>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Full Stack Developer, Data Scientist"
            className="input-field"
            style={{ color: '#fff' }}
          />
        </div>

        {/* Mode */}
        <div style={{ marginBottom: '24px' }}>
          <label className="form-label" style={{ color: 'var(--cyan-primary)', fontWeight: '500', fontSize: '1rem' }}>Interview Mode</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setMode('text')}
              className={`btn-secondary ${mode === 'text' ? 'active' : ''}`}
              style={{ flex: 1, color: mode === 'text' ? 'var(--cyan-primary)' : '#fff' }}
            >
              📝 Text Based
            </button>
            <button
              onClick={() => setMode('virtual')}
              className={`btn-secondary ${mode === 'virtual' ? 'active' : ''}`}
              style={{ flex: 1, color: mode === 'virtual' ? 'var(--cyan-primary)' : '#fff' }}
            >
              🎥 Virtual (Voice & Camera)
            </button>
          </div>
        </div>

        {/* Difficulty */}
        <div style={{ marginBottom: '24px' }}>
          <label className="form-label" style={{ color: 'var(--cyan-primary)', fontWeight: '500', fontSize: '1rem' }}>Difficulty Level</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['easy', 'medium', 'hard'].map(d => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`btn-secondary ${difficulty === d ? 'active' : ''}`}
                style={{ flex: 1, color: difficulty === d ? 'var(--cyan-primary)' : '#fff' }}
              >
                {d.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Question Types */}
        <div style={{ marginBottom: '24px' }}>
          <label className="form-label" style={{ color: 'var(--cyan-primary)', fontWeight: '500', fontSize: '1rem' }}>Assessment Modules</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[
              { key: 'technical', label: 'Technical' },
              { key: 'hr', label: 'HR' },
              { key: 'project', label: 'Project' },
              { key: 'scenario', label: 'Scenario' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => toggleType(key)}
                className={`btn-secondary ${types.includes(key) ? 'active' : ''}`}
                style={{ color: types.includes(key) ? 'var(--cyan-primary)' : '#fff' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Questions */}
        <div style={{ marginBottom: '24px' }}>
          <label className="form-label" style={{ color: 'var(--cyan-primary)', fontWeight: '500', fontSize: '1rem' }}>
            Question Count
          </label>
          <select
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            className="input-field"
            style={{ cursor: 'pointer', appearance: 'auto', color: '#fff' }}
          >
            <option value="" disabled style={{ color: 'var(--text-muted)', display: 'none' }}>
              Select question count...
            </option>
            {[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(num => (
              <option key={num} value={num} style={{ background: 'var(--bg-panel)', color: 'var(--text-main)' }}>
                {num}
              </option>
            ))}
          </select>
        </div>

        {/* Skills preview */}
        <div style={{ marginBottom: '32px' }}>
          <label className="form-label" style={{ color: 'var(--cyan-primary)', fontWeight: '500', fontSize: '1rem' }}>Detected Skills</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {profile.skills?.map((s, i) => (
              <span key={i} className="badge">{s}</span>
            ))}
          </div>
        </div>

        {error && <p style={{ color: 'var(--error)', marginBottom: '16px', textAlign: 'center', fontWeight: 'bold' }}>⚠️ {error}</p>}

        <button onClick={handleStart} className="btn-primary">
          Initialize Interview Sequence
        </button>
      </div>
    </div>
  );
}