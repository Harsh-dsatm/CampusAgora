import React, { useState, useEffect } from 'react';
import { 
    Settings, 
    Palette, 
    Bell, 
    ShieldAlert, 
    BookOpen,
    Save,
    Sparkles
} from 'lucide-react';
import { useToast } from '../components/Toast';

const SettingsPage = () => {
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState('appearance');

    // State for toggles
    const [theme, setTheme] = useState('dark');
    const [fontSize, setFontSize] = useState('medium');
    const [emailNotif, setEmailNotif] = useState(true);
    const [pushNotif, setPushNotif] = useState(true);
    const [profilePrivacy, setProfilePrivacy] = useState(false);
    
    // Personal notes
    const [notes, setNotes] = useState(() => {
        return localStorage.getItem('CampusConnect_PersonalNotes') || 
            '- Prepare for the Amazon Mock Interview\n- Read System Design Primer (Sharding & Replication)\n- Book a slot with Ananya Sen regarding GSoC references';
    });

    const handleSaveNotes = () => {
        localStorage.setItem('CampusConnect_PersonalNotes', notes);
        showToast('Personal notes saved successfully!', 'success');
    };

    const handleTogglePrivacy = () => {
        const state = !profilePrivacy;
        setProfilePrivacy(state);
        showToast(state ? 'Profile set to private.' : 'Profile is now visible to alumni.', 'info');
    };

    const handleSaveSettings = () => {
        showToast('Settings saved successfully!', 'success');
    };

    return (
        <div className="w-full">
            <header className="page-header">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">Settings</h1>
                    <p className="text-slate-400 m-0 mt-1">Customize your platform experience, preferences, and privacy controls.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Tabs Sidebar */}
                <div className="md:col-span-1 flex flex-col gap-2">
                    <button
                        onClick={() => setActiveTab('appearance')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left cursor-pointer transition-all border-none ${
                            activeTab === 'appearance'
                                ? 'bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                                : 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <Palette className="w-4 h-4" /> Appearance
                    </button>
                    <button
                        onClick={() => setActiveTab('notifications')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left cursor-pointer transition-all border-none ${
                            activeTab === 'notifications'
                                ? 'bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                                : 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <Bell className="w-4 h-4" /> Notifications
                    </button>
                    <button
                        onClick={() => setActiveTab('privacy')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left cursor-pointer transition-all border-none ${
                            activeTab === 'privacy'
                                ? 'bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                                : 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <ShieldAlert className="w-4 h-4" /> Security & Privacy
                    </button>
                    <button
                        onClick={() => setActiveTab('notes')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-left cursor-pointer transition-all border-none ${
                            activeTab === 'notes'
                                ? 'bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                                : 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <BookOpen className="w-4 h-4" /> Personal Notes
                    </button>
                </div>

                {/* Form Panels */}
                <div className="md:col-span-3">
                    <div className="glass-panel p-8 rounded-3xl min-h-[350px] flex flex-col justify-between">
                        {/* Tab Content */}
                        <div>
                            {activeTab === 'appearance' && (
                                <div className="space-y-6">
                                    <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">Appearance Settings</h3>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200">Theme Mode</h4>
                                                <p className="text-xs text-slate-500 mt-0.5">Toggle between dark obsidian and clean light mode.</p>
                                            </div>
                                            <select 
                                                value={theme}
                                                onChange={(e) => {
                                                    setTheme(e.target.value);
                                                    showToast(`Swapped to ${e.target.value} theme`, 'info');
                                                }}
                                                className="bg-black/25 border border-cyan-500/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-cyan-500/35"
                                            >
                                                <option value="dark">Deep Obsidian (Dark)</option>
                                                <option value="light" disabled>Light Mode (Unavailable)</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-cyan-500/5 pt-4">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200">System Font Size</h4>
                                                <p className="text-xs text-slate-500 mt-0.5">Adjust scaling of textual contents.</p>
                                            </div>
                                            <select 
                                                value={fontSize}
                                                onChange={(e) => {
                                                    setFontSize(e.target.value);
                                                    showToast(`Font scaling: ${e.target.value}`, 'info');
                                                }}
                                                className="bg-black/25 border border-cyan-500/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-cyan-500/35"
                                            >
                                                <option value="small">Small (13px)</option>
                                                <option value="medium">Medium (14px)</option>
                                                <option value="large">Large (16px)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="space-y-6">
                                    <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">Notification Preferences</h3>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200">Email Notifications</h4>
                                                <p className="text-xs text-slate-500 mt-0.5">Receive reminders regarding scheduled alumni sessions.</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={emailNotif}
                                                    onChange={() => setEmailNotif(!emailNotif)}
                                                    className="sr-only peer cursor-pointer"
                                                />
                                                <div className="w-10 h-5 bg-black/40 rounded-full peer peer-focus:ring-1 peer-focus:ring-cyan-500/30 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 peer-checked:after:bg-cyan-400 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-950 peer-checked:border peer-checked:border-cyan-500/30"></div>
                                            </label>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-cyan-500/5 pt-4">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200">Browser Push Alerts</h4>
                                                <p className="text-xs text-slate-500 mt-0.5">Receive immediate notifications regarding incoming messages.</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={pushNotif}
                                                    onChange={() => setPushNotif(!pushNotif)}
                                                    className="sr-only peer cursor-pointer"
                                                />
                                                <div className="w-10 h-5 bg-black/40 rounded-full peer peer-focus:ring-1 peer-focus:ring-cyan-500/30 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 peer-checked:after:bg-cyan-400 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-950 peer-checked:border peer-checked:border-cyan-500/30"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'privacy' && (
                                <div className="space-y-6">
                                    <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">Security & Privacy</h3>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200">Private Profile Mode</h4>
                                                <p className="text-xs text-slate-500 mt-0.5">Hide your portfolio from Alumni and search queries.</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={profilePrivacy}
                                                    onChange={handleTogglePrivacy}
                                                    className="sr-only peer cursor-pointer"
                                                />
                                                <div className="w-10 h-5 bg-black/40 rounded-full peer peer-focus:ring-1 peer-focus:ring-cyan-500/30 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 peer-checked:after:bg-cyan-400 after:border-none after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-950 peer-checked:border peer-checked:border-cyan-500/30"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notes' && (
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-base font-bold text-white uppercase tracking-wider m-0">Personal Study Notes</h3>
                                        <button 
                                            onClick={handleSaveNotes}
                                            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all shadow-md"
                                        >
                                            <Save className="w-3.5 h-3.5" /> Save Notes
                                        </button>
                                    </div>
                                    
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Use this persistent notepad to keep track of your interview checklist, study goals, or questions you plan to ask mentors. Your entries are saved locally.
                                    </p>

                                    <textarea
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        rows="8"
                                        className="w-full bg-black/25 border border-cyan-500/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-cyan-500/35 transition-all resize-none font-mono"
                                        placeholder="Type your notes here..."
                                    />
                                </div>
                            )}
                        </div>

                        {/* Footer actions for non-notes tabs */}
                        {activeTab !== 'notes' && (
                            <div className="border-t border-cyan-500/5 pt-6 mt-8 flex justify-end gap-3">
                                <button 
                                    onClick={handleSaveSettings}
                                    className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white rounded-xl text-xs font-semibold cursor-pointer transition-all shadow-md"
                                >
                                    Save Preferences
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
