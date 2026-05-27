import { useState, useEffect, useRef } from 'react';
import { generateQuestions, evaluateAnswer } from '../services/api';
import '../App.css';

export default function VirtualInterview({ profile, config, onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [evaluations, setEvaluations] = useState([]);
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [phase, setPhase] = useState('intro'); // intro, question, evaluating, done

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    loadQuestions();
    return () => cleanup();
  }, []);

  const cleanup = () => {
    stopCamera();
    stopListening();
    clearInterval(timerRef.current);
  };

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
      console.error(err);
    }
    setLoading(false);
  };

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Browser blocks camera access (requires HTTPS or localhost).");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraOn(true);
      setCameraError('');
    } catch (err) {
      console.error("Camera Error:", err);
      setCameraError(err.message || 'Camera access denied.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
  };

  const speakQuestion = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.9;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    }
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition not supported in this browser. Please use Chrome/Edge on a secure connection (HTTPS/localhost).');
      return;
    }
    
    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (e) => {
        let final = '';
        for (let i = 0; i < e.results.length; i++) {
          if (e.results[i].isFinal) final += e.results[i][0].transcript + ' ';
        }
        setTranscript(final); 
      };

      recognition.onerror = (e) => {
        console.error("Speech Recognition Error:", e.error);
        alert(`Microphone Error: ${e.error}. Please check browser permissions.`);
        setListening(false);
      };
      
      recognition.onend = () => setListening(false);

      recognitionRef.current = recognition;
      recognition.start();
      setListening(true);
    } catch (err) {
      console.error("Failed to start speech recognition:", err);
      alert(`Failed to start mic: ${err.message}`);
    }
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const startTimer = () => {
    setTimeLeft(180);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          stopListening();
          handleSubmitAnswer(true); // auto submit
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const beginInterview = () => {
    setPhase('question');
    startCamera();
    const q = questions[0];
    setTimeout(() => speakQuestion(q.question), 1000);
    startTimer();
  };

  const handleSubmitAnswer = async (isTimeUp = false) => {
    if (!isTimeUp && !transcript.trim()) return;
    clearInterval(timerRef.current);
    stopListening();
    setEvaluating(true);
    setPhase('evaluating');

    try {
      const q = questions[current];
      const finalAnswer = isTimeUp && !transcript.trim() 
        ? "No answer provided within the time limit." 
        : transcript;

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
        setTimeout(() => {
          setCurrent(current + 1);
          setTranscript('');
          setPhase('question');
          setEvaluating(false);
          const nextQ = questions[current + 1];
          speakQuestion(nextQ.question);
          startTimer();
        }, 2000);
      } else {
        stopCamera();
        onFinish(updated);
      }
    } catch (err) {
      console.error(err);
      setEvaluating(false);
      setPhase('question');
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) return (
    <div className="app-container">
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <h2 className="title-gradient pulse-anim" style={{ background: 'none', color: 'var(--cyan-primary)' }}>Initializing Virtual Matrix...</h2>
        <p className="subtitle">Preparing camera and audio interfaces</p>
      </div>
    </div>
  );

  // INTRO SCREEN
  if (phase === 'intro') return (
    <div className="app-container">
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <h1 className="title-gradient">🎥 Virtual Interview</h1>
        <p className="subtitle">Hi <span style={{ color: 'var(--cyan-primary)' }}>{profile.name}</span>, get ready for your interview!</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px', border: '1px solid var(--cyan-border)' }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '8px' }}>📊 {config?.difficulty || 'Medium'}</div>
            <div style={{ color: 'var(--text-muted)' }}>Difficulty</div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px', border: '1px solid var(--cyan-border)' }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--cyan-primary)' }}>❓ {questions.length}</div>
            <div style={{ color: 'var(--text-muted)' }}>Questions</div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px', border: '1px solid var(--cyan-border)' }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--warning)' }}>⏱️ 3:00</div>
            <div style={{ color: 'var(--text-muted)' }}>Per Question</div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px', border: '1px solid var(--cyan-border)' }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--purple-accent)' }}>🎤 Voice</div>
            <div style={{ color: 'var(--text-muted)' }}>Answers</div>
          </div>
        </div>

        <div style={{ background: 'rgba(0,229,255,0.05)', borderRadius: '12px', padding: '24px', textAlign: 'left', marginBottom: '32px', borderLeft: '4px solid var(--cyan-primary)' }}>
          <p style={{ fontWeight: 'bold', color: 'var(--cyan-primary)', marginBottom: '12px' }}>💡 Tips:</p>
          <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-main)', lineHeight: '1.8' }}>
            <li>Speak clearly and at a normal pace</li>
            <li>Allow microphone & camera access when prompted</li>
            <li>Use Google Chrome for the best voice recognition</li>
            <li>The system will automatically advance when the timer runs out</li>
          </ul>
        </div>

        <button onClick={beginInterview} className="btn-primary pulse-anim">
          🚀 Connect and Begin
        </button>
      </div>
    </div>
  );

  const q = questions[current];
  const progress = (current / questions.length) * 100;

  return (
    <div className="app-container" style={{ padding: '20px', alignItems: 'stretch' }}>
      <div style={{ display: 'flex', gap: '24px', width: '100%', maxWidth: '1200px', margin: '0 auto', flexWrap: 'wrap' }}>

        {/* Left — Camera + Controls */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Camera Box */}
          <div className="glass-panel" style={{ padding: '0', overflow: 'hidden', height: '300px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {cameraOn ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
              />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📷</div>
                <p>{cameraError || 'Camera offline'}</p>
                <button onClick={startCamera} className="btn-secondary" style={{ marginTop: '12px' }}>
                  Enable Camera
                </button>
              </div>
            )}
            
            {/* Timer Overlay */}
            <div style={{ 
              position: 'absolute', top: '16px', right: '16px', 
              background: 'rgba(0,0,0,0.7)', padding: '6px 12px', borderRadius: '20px', 
              fontWeight: 'bold', fontSize: '1.2rem',
              color: timeLeft <= 60 ? 'var(--error)' : 'var(--cyan-primary)',
              textShadow: timeLeft <= 60 ? '0 0 10px rgba(239,68,68,0.5)' : 'none',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              ⏱️ {formatTime(timeLeft)}
            </div>
            
            {/* Listening Indicator */}
            {listening && (
              <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(239,68,68,0.8)', padding: '6px 16px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', animation: 'pulseGlow 2s infinite' }}>
                🔴 REC
              </div>
            )}
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <p style={{ textAlign: 'center', marginBottom: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Node {current + 1} of {questions.length}</p>
            <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginBottom: '24px', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--cyan-primary), var(--purple-accent))', width: `${progress}%`, transition: 'width 0.4s ease' }} />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={listening ? stopListening : startListening}
                className="btn-primary"
                style={{ flex: 1, background: listening ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.1)', borderColor: listening ? 'var(--error)' : 'var(--success)', color: listening ? 'var(--error)' : 'var(--success)' }}
              >
                {listening ? '⏹ Stop Mic' : '🎤 Start Mic'}
              </button>
              <button
                onClick={() => speakQuestion(q.question)}
                className="btn-secondary"
              >
                🔊 Replay
              </button>
            </div>
          </div>
        </div>

        {/* Right — Question + Transcript */}
        <div className="glass-panel" style={{ flex: '2 1 500px', display: 'flex', flexDirection: 'column', padding: '32px', margin: 0, maxWidth: 'none' }}>
          
          <div className="badge" style={{ alignSelf: 'flex-start', marginBottom: '20px' }}>
            {q.topic} • {q.difficulty || config?.difficulty || 'medium'}
          </div>

          <h2 
            style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '32px', lineHeight: '1.6', fontWeight: '500', userSelect: 'none' }}
            onCopy={e => e.preventDefault()}
          >
            {q.question}
          </h2>

          <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', border: '1px solid var(--cyan-border)', borderRadius: '12px', padding: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
            <p style={{ color: 'var(--cyan-primary)', fontSize: '0.9rem', marginBottom: '12px', fontWeight: 'bold' }}>
              {listening ? '🔴 Capturing audio...' : '📝 Transcript'}
            </p>
            <p style={{ color: 'var(--text-main)', lineHeight: '1.6', flex: 1, margin: 0, fontStyle: transcript ? 'normal' : 'italic', opacity: transcript ? 1 : 0.5 }}>
              {transcript || 'Start speaking or type below...'}
            </p>
          </div>

          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            onPaste={(e) => {
              e.preventDefault();
              alert("Pasting is disabled for the mock interview.");
            }}
            placeholder="Manual input fallback..."
            className="input-field"
            rows={3}
            style={{ marginBottom: '24px', resize: 'vertical' }}
          />

          <button
            onClick={() => handleSubmitAnswer(false)}
            disabled={!transcript.trim() || evaluating}
            className={`btn-primary ${evaluating ? 'pulse-anim' : ''}`}
            style={{ alignSelf: 'flex-end', width: 'auto', minWidth: '200px' }}
          >
            {phase === 'evaluating' ? '⏳ Processing...' :
              current + 1 === questions.length ? 'Finalize Sequence' : 'Submit & Proceed'}
          </button>

        </div>
      </div>
    </div>
  );
}