import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, ShieldCheck, User, Lock } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [focusedField, setFocusedField] = useState('email');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const roles = [
        { id: 'student', label: 'Student', icon: GraduationCap },
        { id: 'alumni', label: 'Senior / Alumni', icon: Briefcase },
        { id: 'admin', label: 'Admin', icon: ShieldCheck }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulated Authentication
        const userData = {
            email,
            role,
            name: role === 'student' ? 'Rohit Sharma' : role === 'alumni' ? 'Ananya Sen' : 'Administrator',
            avatar: role === 'student' 
                ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' 
                : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
        };
        
        window.setTimeout(() => {
            localStorage.setItem('user', JSON.stringify(userData));
            onLogin(userData);
            navigate('/');
        }, 900);
    };

    return (
        <div className="auth-container">
            <div className="background-mesh"></div>
            <div className={`login-lookout ${focusedField === 'password' ? 'is-private' : ''} ${email ? 'is-curious' : ''}`}>
                <div className="lookout-person lookout-left">
                    <span className="lookout-hair"></span>
                    <span className="lookout-eyes"><i></i><i></i></span>
                </div>
                <div className="lookout-person lookout-right">
                    <span className="lookout-hair"></span>
                    <span className="lookout-eyes"><i></i><i></i></span>
                </div>
            </div>
            <div className="auth-card glass-panel">
                <div className="auth-header">
                    <h1 className="text-4xl font-bold tracking-tight">
                        <span className="gradient-text">CampusConnect</span>
                        <span className="ai-badge">AI</span>
                    </h1>
                    <p>Connect. Collaborate. Grow.</p>
                </div>

                {/* Role Selector Tabs */}
                <div className="auth-toggle">
                    {roles.map((r) => {
                        const IconComponent = r.icon;
                        const isActive = role === r.id;
                        return (
                            <button
                                key={r.id}
                                type="button"
                                onClick={() => setRole(r.id)}
                                className={`toggle-btn flex flex-col items-center justify-center py-2 px-1 text-xs font-medium rounded-md transition-all duration-200 z-10 ${isActive
                                        ? 'active'
                                        : 'hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <IconComponent className="w-5 h-5 mb-1" />
                                <span>{r.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="input-group">
                        <label>
                            {role === 'student' ? 'USN or Email' : 'Email Address'}
                        </label>
                        <div className="input-wrapper">
                            <User />
                            <input
                                type="text"
                                required
                                placeholder={role === 'student' ? "1DS20CS001 or student@college.edu" : "name@example.com"}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onFocus={() => setFocusedField('email')}
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <Lock />
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onFocus={() => setFocusedField('password')}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm py-1">
                        <label className="flex items-center text-slate-400 cursor-pointer hover:text-white transition-colors">
                            <input
                                type="checkbox"
                                className="mr-2 h-4 w-4 bg-black/40 border border-slate-700 rounded checked:bg-cyan-500 cursor-pointer"
                            />
                            Remember me
                        </label>
                        <a href="#" className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Opening your campus space...' : 'Secure Login'}
                    </button>
                </form>

                {role !== 'admin' && (
                    <div className="mt-8 text-center text-sm text-slate-400">
                        Don't have an account?{' '}
                        <a href="#" className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
                            Sign Up as {role === 'student' ? 'Student' : 'Alumni'}
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LoginPage;
