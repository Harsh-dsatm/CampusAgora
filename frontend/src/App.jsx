import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import InterviewFlowPage from './pages/InterviewFlowPage';
import ResumeReviewerPage from './pages/ResumeReviewerPage';
import AIAssistantPage from './pages/AIAssistantPage';
import ClubsPage from './pages/ClubsPage';
import AlumniPage from './pages/AlumniPage';
import SettingsPage from './pages/SettingsPage';

const routeMoments = {
    '/': {
        eyebrow: 'Opening your feed',
        title: 'Gathering campus updates',
        note: 'Checking fresh posts, mentor notes, and your next move.'
    },
    '/interview': {
        eyebrow: 'Preparing interview room',
        title: 'Warming up the AI interviewer',
        note: 'Mic check, question bank, and feedback desk are lining up.'
    },
    '/resume-reviewer': {
        eyebrow: 'Opening resume desk',
        title: 'Setting up a sharper review',
        note: 'Bringing your files, signals, and improvement cues together.'
    },
    '/assistant': {
        eyebrow: 'Calling AI companion',
        title: 'Had your tea? The assistant is waking up',
        note: 'Loading prompts, chat context, and a clean place to think.'
    },
    '/clubs': {
        eyebrow: 'Entering clubs hub',
        title: 'Finding active campus circles',
        note: 'Events, communities, and project energy are coming into view.'
    },
    '/alumni': {
        eyebrow: 'Opening alumni connect',
        title: 'Checking mentor availability',
        note: 'Pulling conversations and senior guidance into one place.'
    },
    '/settings': {
        eyebrow: 'Opening controls',
        title: 'Tuning your workspace',
        note: 'Preferences and account tools are almost ready.'
    }
};

const readStoredUser = () => {
    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
        return null;
    }

    try {
        return JSON.parse(storedUser);
    } catch {
        return null;
    }
};

const ModuleStage = ({ moment, children }) => {
    const [opening, setOpening] = useState(Boolean(moment));

    useEffect(() => {
        const openingTimer = window.setTimeout(() => {
            setOpening(false);
        }, 1150);

        return () => window.clearTimeout(openingTimer);
    }, []);

    return (
        <>
            {opening && moment && (
                <section className="module-opening glass-panel" role="status" aria-live="polite">
                    <div className="opening-pulse" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <p>{moment.eyebrow}</p>
                    <h2>{moment.title}</h2>
                    <small>{moment.note}</small>
                    <div className="opening-track" aria-hidden="true">
                        <span></span>
                    </div>
                </section>
            )}

            <div className={`route-stage ${opening ? 'is-opening' : 'is-ready'}`}>
                {children}
            </div>
        </>
    );
};

export default function App() {
    const [user, setUser] = useState(readStoredUser);
    const location = useLocation();

    const handleLogin = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        setUser(null);
    };

    // If user is not logged in and not on login page, redirect to login
    if (!user && location.pathname !== '/login') {
        return <Navigate to="/login" replace />;
    }

    // If user is logged in and tries to go to login page, redirect to home
    if (user && location.pathname === '/login') {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <div className="background-mesh"></div>
            
            {location.pathname === '/login' ? (
                <Routes>
                    <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                </Routes>
            ) : (
                <div className="app-layout">
                    {/* Persistent Sidebar */}
                    <Sidebar user={user} onLogout={handleLogout} />
                    
                    {/* Dynamic Main Content */}
                    <main className="main-content">
                        <ModuleStage
                            key={location.pathname}
                            moment={routeMoments[location.pathname] || routeMoments['/']}
                        >
                            <Routes>
                                <Route path="/" element={<DashboardPage user={user} />} />
                                <Route path="/interview" element={<InterviewFlowPage />} />
                                <Route path="/resume-reviewer" element={<ResumeReviewerPage />} />
                                <Route path="/assistant" element={<AIAssistantPage />} />
                                <Route path="/clubs" element={<ClubsPage />} />
                                <Route path="/alumni" element={<AlumniPage />} />
                                <Route path="/settings" element={<SettingsPage />} />
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </ModuleStage>
                    </main>
                </div>
            )}
        </>
    );
}
