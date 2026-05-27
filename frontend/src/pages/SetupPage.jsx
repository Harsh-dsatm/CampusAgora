import { useState } from 'react';

export default function SetupPage({ profile, onSetupComplete }) {
  const [difficulty, setDifficulty] = useState('medium');
  const [questionTypes, setQuestionTypes] = useState(['technical', 'hr', 'scenario']);
  const [mode, setMode] = useState('text');

  const toggleType = (type) => {
    if (questionTypes.includes(type)) {
      if (questionTypes.length === 1) return;
      setQuestionTypes(questionTypes.filter(t => t !== type));
    } else {
      setQuestionTypes([...questionTypes, type]);
    }
  };

  const handleStart = () => {
    onSetupComplete({ difficulty, questionTypes, mode });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h1 style={styles.title}>⚙️ Interview Setup</h1>
        <p style={styles.subtitle}>
          Hi <b>{profile.name}</b>! Customize your interview before we begin.
        </p>

        {/* Detected Skills */}
        <div style={styles.section}>
          <h3 style={styles.label}>🧠 Your Skills</h3>
          