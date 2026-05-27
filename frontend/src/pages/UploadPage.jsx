import { useState } from 'react';
import { uploadResume } from '../services/api';
import '../App.css'; // Ensure styles are imported

export default function UploadPage({ onProfileReady }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async () => {
    if (!file) return setError('Please select a PDF file');
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('resume', file);
      const res = await uploadResume(formData);
      onProfileReady(res.data.profile);
    } catch (err) {
      setError('Failed to upload resume. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <h1 className="title-gradient">AI Mock Interview</h1>
        <p className="subtitle">Upload your resume to get personalized interview questions</p>

        <div 
          style={{
            border: '2px dashed var(--cyan-primary)',
            borderRadius: '12px',
            padding: '40px 24px',
            marginBottom: '24px',
            cursor: 'pointer',
            background: 'rgba(0, 229, 255, 0.02)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0, 229, 255, 0.05)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0, 229, 255, 0.02)'}
        >
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ width: '100%', cursor: 'pointer', color: 'var(--text-main)' }}
          />
          {file && <p style={{ color: 'var(--cyan-primary)', marginTop: '16px', fontWeight: 'bold' }}>📄 {file.name}</p>}
        </div>

        {error && <p style={{ color: 'var(--error)', marginBottom: '16px' }}>{error}</p>}

        <button
          onClick={handleUpload}
          disabled={loading}
          className={`btn-primary ${loading ? 'pulse-anim' : ''}`}
        >
          {loading ? 'Analyzing Resume...' : 'Start Interview System'}
        </button>
      </div>
    </div>
  );
}