import { useState } from 'react';
import UploadPage from './pages/UploadPage';
import ConfigPage from './pages/ConfigPage';
import InterviewPage from './pages/InterviewPage';
import VirtualInterview from './pages/VirtualInterview';
import ResultsPage from './pages/ResultsPage';

export default function App() {
  const [stage, setStage] = useState('upload');
  const [profile, setProfile] = useState(null);
  const [config, setConfig] = useState(null);
  const [evaluations, setEvaluations] = useState([]);

  const handleProfileReady = (p) => {
    setProfile(p);
    setStage('config');
  };

  const handleConfigDone = (c) => {
    setConfig(c);
    setStage('interview');
  };

  const handleFinish = (evals) => {
    setEvaluations(evals);
    setStage('results');
  };

  const handleRestart = () => {
    setProfile(null);
    setConfig(null);
    setEvaluations([]);
    setStage('upload');
  };

  return (
    <>
      <div className="background-mesh"></div>
      {stage === 'upload' && <UploadPage onProfileReady={handleProfileReady} />}
      {stage === 'config' && <ConfigPage profile={profile} onStart={handleConfigDone} />}
      {stage === 'interview' && config?.mode === 'virtual' && <VirtualInterview profile={profile} config={config} onFinish={handleFinish} />}
      {stage === 'interview' && config?.mode !== 'virtual' && <InterviewPage profile={profile} config={config} onFinish={handleFinish} />}
      {stage === 'results' && <ResultsPage profile={profile} evaluations={evaluations} onRestart={handleRestart} />}
    </>
  );
}