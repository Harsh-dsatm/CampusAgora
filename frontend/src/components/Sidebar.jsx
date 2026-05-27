import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
    Home, 
    Video, 
    FileCheck, 
    Bot, 
    Users, 
    Network, 
    Settings, 
    LogOut,
    Sparkles,
    PanelLeftClose,
    PanelLeftOpen
} from 'lucide-react';

const Sidebar = ({ user, onLogout }) => {
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(() => window.matchMedia('(max-width: 1080px)').matches);

    const menuItems = [
        { path: '/', label: 'Home Feed', icon: Home },
        { path: '/interview', label: 'AI Mock Interview', icon: Video, badge: 'Active' },
        { path: '/resume-reviewer', label: 'Resume Reviewer', icon: FileCheck },
        { path: '/assistant', label: 'AI Chat Assistant', icon: Bot },
        { path: '/clubs', label: 'Clubs Hub', icon: Users },
        { path: '/alumni', label: 'Alumni Connect', icon: Network },
        { path: '/settings', label: 'Settings', icon: Settings },
    ];

    const handleLogoutClick = () => {
        localStorage.removeItem('user');
        onLogout();
        navigate('/login');
    };

    return (
        <aside className={`sidebar glass-panel ${collapsed ? 'is-collapsed' : ''}`}>
            {/* Header */}
            <div className="sidebar-header flex items-center justify-between border-b border-cyan-500/10 pb-6">
                <div className="sidebar-brand flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>
                    <div className="sidebar-copy">
                        <h1 className="text-xl font-bold tracking-wide text-white leading-none flex items-center">
                            CampusConnect
                        </h1>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded mt-1 inline-block">
                            AI Suite
                        </span>
                    </div>
                </div>
                <button
                    type="button"
                    className="sidebar-toggle"
                    onClick={() => setCollapsed((current) => !current)}
                    aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                    title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                >
                    {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
                </button>
            </div>

            {/* Navigation links */}
            <nav className="sidebar-nav py-6">
                {menuItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            title={collapsed ? item.label : undefined}
                            className={({ isActive }) => 
                                `nav-btn relative flex items-center justify-between ${isActive ? 'active' : ''}`
                            }
                        >
                            <div className="nav-label flex items-center gap-3">
                                <IconComponent className="w-5 h-5" />
                                <span className="sidebar-copy">{item.label}</span>
                            </div>
                            {item.badge && (
                                <span className="sidebar-badge text-[9px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
                                    {item.badge}
                                </span>
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* User card & Logout footer */}
            <div className="sidebar-footer">
                {user && (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-black/20 border border-cyan-500/5 mb-4">
                        <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="w-10 h-10 rounded-full border border-cyan-400/30 object-cover"
                        />
                        <div className="sidebar-copy flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-white truncate leading-tight">
                                {user.name}
                            </h4>
                            <p className="text-xs text-slate-400 capitalize truncate mt-0.5">
                                {user.role}
                            </p>
                        </div>
                    </div>
                )}
                
                <button
                    onClick={handleLogoutClick}
                    className="nav-btn hover:text-rose-400 hover:bg-rose-500/5 border border-transparent hover:border-rose-500/10 w-full"
                    title={collapsed ? 'Log Out' : undefined}
                >
                    <LogOut className="w-5 h-5 text-rose-500" />
                    <span className="sidebar-copy text-rose-500 font-semibold">Log Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
