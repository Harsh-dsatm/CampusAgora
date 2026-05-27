import React, { useState, useEffect } from 'react';
import { 
    Search, 
    Network, 
    X, 
    MessageSquare, 
    Calendar, 
    ChevronRight, 
    Check, 
    Clock, 
    Briefcase,
    GraduationCap,
    Send,
    CalendarCheck2
} from 'lucide-react';
import { useToast } from '../components/Toast';

const AlumniPage = () => {
    const { showToast } = useToast();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCompany, setSelectedCompany] = useState('all');
    
    // Active Modals State
    const [activeAlumniProfile, setActiveAlumniProfile] = useState(null);
    const [messageAlumni, setMessageAlumni] = useState(null);
    const [scheduleAlumni, setScheduleAlumni] = useState(null);
    
    // Inputs
    const [messageInput, setMessageInput] = useState('');
    const [scheduleDate, setScheduleDate] = useState('');
    const [scheduleTopic, setScheduleTopic] = useState('Career Roadmap');

    // Alumni Data List
    const [alumniList, setAlumniList] = useState([
        {
            id: 1,
            name: 'Ananya Sen',
            role: 'Software Engineer',
            company: 'Google',
            img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
            connected: 'connected',
            skills: ['React', 'Node.js', 'System Design', 'GSoC Prep'],
            bio: 'Graduated in 2023. Currently building scalable microservices at Google. Passionate about helping students get into open-source programs and SDE roles.'
        },
        {
            id: 2,
            name: 'Rohit Deshmukh',
            role: 'Data Scientist',
            company: 'Microsoft',
            img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
            connected: 'connect',
            skills: ['Python', 'TensorFlow', 'NLP', 'Data Structures'],
            bio: 'Alumni batch of 2022. Working on Azure Cognitive Services. Happy to review ML portfolios and guide on coding interview preparations.'
        },
        {
            id: 3,
            name: 'Priyanka Rao',
            role: 'Product Manager',
            company: 'Amazon',
            img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
            connected: 'pending',
            skills: ['Product Roadmap', 'SQL', 'System Architecture', 'SDE prep'],
            bio: 'Class of 2021. Leads consumer checkout flows at Amazon. Love to discuss tech product management, case interviews, and career transitions.'
        },
        {
            id: 4,
            name: 'Suhas Kulkarni',
            role: 'DevOps Architect',
            company: 'AWS',
            img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
            connected: 'connect',
            skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS Architecture'],
            bio: 'Batch of 2020. Specializes in cloud infrastructure automation and CI/CD pipelines. Can guide on cloud certifications and systems operations.'
        }
    ]);

    // Active Chat logs
    const [chatLogs, setChatLogs] = useState({
        1: [
            { id: 1, sender: 'alumni', text: 'Hey there! How can I help you today with your GSoC prep?' }
        ]
    });

    // Scheduled Sessions
    const [scheduledSessions, setScheduledSessions] = useState(() => {
        const stored = localStorage.getItem('CampusConnect_AlumniSessions');
        if (stored) {
            try {
                // Parse date strings back into Date objects
                const parsed = JSON.parse(stored);
                return parsed.map(s => ({ ...s, datetime: new Date(s.datetime) }));
            } catch(e) {}
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('CampusConnect_AlumniSessions', JSON.stringify(scheduledSessions));
    }, [scheduledSessions]);

    const handleConnectToggle = (id) => {
        setAlumniList(alumniList.map(a => {
            if (a.id === id) {
                if (a.connected === 'connect') {
                    showToast(`Connection request sent to ${a.name}!`, 'success');
                    return { ...a, connected: 'pending' };
                } else if (a.connected === 'pending') {
                    showToast(`You are now connected with ${a.name}!`, 'success');
                    return { ...a, connected: 'connected' };
                } else {
                    showToast(`Removed connection with ${a.name}`, 'info');
                    return { ...a, connected: 'connect' };
                }
            }
            return a;
        }));
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageInput.trim()) return;

        const alumniId = messageAlumni.id;
        const newMsg = {
            id: Date.now(),
            sender: 'user',
            text: messageInput
        };

        const currentLog = chatLogs[alumniId] || [];
        setChatLogs({
            ...chatLogs,
            [alumniId]: [...currentLog, newMsg]
        });
        
        setMessageInput('');
        showToast('Message sent to ' + messageAlumni.name, 'success');
        
        // Auto alumni mock response
        setTimeout(() => {
            const autoResp = {
                id: Date.now() + 1,
                sender: 'alumni',
                text: `Thanks for reaching out! I will look into this and get back to you shortly. In the meantime, feel free to schedule a quick 15-min chat if you need immediate guidance.`
            };
            setChatLogs(prev => ({
                ...prev,
                [alumniId]: [...(prev[alumniId] || []), autoResp]
            }));
        }, 1200);
    };

    const handleConfirmSchedule = (e) => {
        e.preventDefault();
        if (!scheduleDate) {
            showToast('Please select a date and time', 'error');
            return;
        }

        const newSession = {
            id: 'sess_' + Date.now(),
            alumni: scheduleAlumni,
            datetime: new Date(scheduleDate),
            topic: scheduleTopic,
            status: "Scheduled"
        };

        setScheduledSessions([...scheduledSessions, newSession]);
        setScheduleDate('');
        setScheduleAlumni(null);
        showToast('Session scheduled successfully with ' + scheduleAlumni.name, 'success');
    };

    const handleCancelSession = (id) => {
        setScheduledSessions(scheduledSessions.filter(s => s.id !== id));
        showToast('Session cancelled', 'info');
    };

    const companies = ['all', 'Google', 'Microsoft', 'Amazon', 'AWS'];

    const filteredAlumni = alumniList.filter(a => {
        const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              a.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              a.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCompany = selectedCompany === 'all' || a.company === selectedCompany;
        return matchesSearch && matchesCompany;
    });

    return (
        <div className="w-full">
            <header className="page-header">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">Alumni Connect</h1>
                    <p className="text-slate-400 m-0 mt-1">Connect with industry professionals, book mentorship sessions, and request referrals.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Main Directory panel */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Search and Company filter */}
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-black/10 border border-cyan-500/5 p-4 rounded-3xl">
                        <div className="w-full md:w-80 flex bg-black/35 rounded-xl border border-cyan-500/10 items-center px-3.5 py-1">
                            <Search className="w-4 h-4 text-cyan-400 shrink-0 mr-2" />
                            <input 
                                type="text" 
                                placeholder="Search by name, role, or skill..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent border-none text-xs outline-none text-white py-2 placeholder-slate-500"
                            />
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
                            {companies.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setSelectedCompany(c)}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                                        selectedCompany === c
                                            ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white'
                                            : 'bg-cyan-950/20 text-cyan-400 border border-cyan-500/10'
                                    }`}
                                >
                                    {c === 'all' ? 'All Companies' : c}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Alumni List Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredAlumni.map((alumni) => (
                            <div 
                                key={alumni.id}
                                className="glass-panel p-5 rounded-[24px] border border-cyan-500/5 hover:border-cyan-500/15 transition-all flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <img 
                                                src={alumni.img} 
                                                className="w-12 h-12 rounded-full object-cover border border-cyan-400/20" 
                                                alt={alumni.name} 
                                            />
                                            <div>
                                                <h4 className="text-sm font-bold text-white m-0 leading-tight">{alumni.name}</h4>
                                                <p className="text-[11px] text-slate-400 m-0 mt-1 flex items-center gap-1">
                                                    <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                                                    {alumni.role} @ <strong>{alumni.company}</strong>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                                        {alumni.bio}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 mb-5">
                                        {alumni.skills.map((skill, idx) => (
                                            <span key={idx} className="px-2.5 py-0.5 rounded bg-cyan-950/20 text-cyan-400 border border-cyan-500/10 text-[9px] font-bold">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-t border-cyan-500/5 pt-4 mt-auto">
                                    <div className="grid grid-cols-3 gap-2">
                                        <button 
                                            onClick={() => handleConnectToggle(alumni.id)}
                                            className={`py-2 rounded-lg font-bold text-[10px] cursor-pointer transition-all flex items-center justify-center gap-1 ${
                                                alumni.connected === 'connected'
                                                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20'
                                                    : alumni.connected === 'pending'
                                                    ? 'bg-black/30 text-slate-400 border border-cyan-500/5'
                                                    : 'bg-black/20 text-cyan-400 border border-cyan-500/10 hover:bg-cyan-500/10'
                                            }`}
                                        >
                                            {alumni.connected === 'connected' ? (
                                                <>
                                                    <Check className="w-3 h-3" /> Connected
                                                </>
                                            ) : alumni.connected === 'pending' ? (
                                                <>
                                                    <Clock className="w-3 h-3 animate-pulse" /> Pending
                                                </>
                                            ) : (
                                                'Connect'
                                            )}
                                        </button>
                                        <button 
                                            onClick={() => setActiveAlumniProfile(alumni)}
                                            className="py-2 bg-black/20 text-slate-300 hover:text-white border border-cyan-500/5 hover:border-cyan-500/15 rounded-lg font-bold text-[10px] cursor-pointer transition-all text-center"
                                        >
                                            View
                                        </button>
                                        <button 
                                            onClick={() => setMessageAlumni(alumni)}
                                            className="py-2 bg-black/20 text-slate-300 hover:text-white border border-cyan-500/5 hover:border-cyan-500/15 rounded-lg font-bold text-[10px] cursor-pointer transition-all flex items-center justify-center gap-1"
                                        >
                                            <MessageSquare className="w-3 h-3" /> Chat
                                        </button>
                                    </div>
                                    
                                    <button 
                                        onClick={() => setScheduleAlumni(alumni)}
                                        className="w-full py-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white rounded-lg font-bold text-[10px] cursor-pointer transition-all mt-2.5 flex items-center justify-center gap-1 shadow-md shadow-cyan-500/5"
                                    >
                                        <Calendar className="w-3 h-3" /> Book 1-on-1 Mentorship
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Scheduled sessions */}
                <div className="space-y-6">
                    <div className="glass-panel p-5 rounded-3xl border border-cyan-500/5">
                        <div className="flex items-center gap-2 mb-4">
                            <CalendarCheck2 className="w-5 h-5 text-cyan-400 animate-pulse" />
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider m-0">My Scheduled Sessions</h3>
                        </div>

                        {scheduledSessions.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-xs text-slate-500 m-0">No upcoming sessions. Book a slot with a mentor to get started.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {scheduledSessions.map((session) => {
                                    const dateStr = session.datetime.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
                                    const timeStr = session.datetime.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
                                    return (
                                        <div 
                                            key={session.id}
                                            className="p-4 bg-black/20 border border-cyan-500/5 rounded-2xl flex flex-col justify-between"
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-2.5">
                                                    <img 
                                                        src={session.alumni.img} 
                                                        className="w-8 h-8 rounded-full border border-cyan-400/25 object-cover" 
                                                        alt={session.alumni.name} 
                                                    />
                                                    <div>
                                                        <h5 className="text-xs font-bold text-white m-0 leading-tight">{session.alumni.name}</h5>
                                                        <p className="text-[9px] text-slate-400 m-0 truncate">{session.alumni.role} @ {session.alumni.company}</p>
                                                    </div>
                                                </div>
                                                <span className="text-[8px] font-bold px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 rounded-md border border-cyan-500/20">Scheduled</span>
                                            </div>

                                            <div className="bg-black/30 p-2.5 rounded-xl border border-cyan-500/5 mb-3 text-left">
                                                <p className="text-[10px] font-bold text-slate-200 m-0 flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                                                    {dateStr} at {timeStr}
                                                </p>
                                                <p className="text-[9px] text-slate-500 m-0 mt-1 truncate">Topic: {session.topic}</p>
                                            </div>

                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={() => handleCancelSession(session.id)}
                                                    className="flex-1 py-1.5 text-[9px] font-bold text-rose-500 bg-rose-500/5 hover:bg-rose-500/15 rounded border border-rose-500/10 cursor-pointer transition-colors"
                                                >
                                                    Cancel
                                                </button>
                                                <button className="flex-1 py-1.5 text-[9px] font-bold text-slate-400 bg-black/40 hover:text-white rounded border border-cyan-500/5 cursor-pointer transition-colors">
                                                    Reschedule
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modals */}
            
            {/* 1. View Alumni Profile Modal */}
            {activeAlumniProfile && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
                    <div className="w-full max-w-md glass-panel p-8 rounded-3xl animate-slide-up relative text-center">
                        <button 
                            onClick={() => setActiveAlumniProfile(null)}
                            className="absolute top-6 right-6 p-1.5 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex flex-col items-center mt-4">
                            <img 
                                src={activeAlumniProfile.img} 
                                className="w-20 h-20 rounded-full border border-cyan-400 object-cover shadow-md mb-4" 
                                alt={activeAlumniProfile.name} 
                            />
                            <h3 className="text-lg font-bold text-white m-0 leading-tight">{activeAlumniProfile.name}</h3>
                            <p className="text-xs text-cyan-400 font-semibold mt-1 flex items-center gap-1.5">
                                <Briefcase className="w-3.5 h-3.5" />
                                {activeAlumniProfile.role} @ {activeAlumniProfile.company}
                            </p>

                            <p className="text-xs text-slate-300 mt-5 leading-relaxed bg-black/15 p-4 rounded-2xl border border-cyan-500/5 text-left">
                                {activeAlumniProfile.bio}
                            </p>

                            <div className="w-full mt-6 text-left">
                                <h5 className="text-[10px] font-bold text-white uppercase tracking-wider mb-2">Mentor Expertise</h5>
                                <div className="flex flex-wrap gap-1.5">
                                    {activeAlumniProfile.skills.map((skill, idx) => (
                                        <span key={idx} className="px-2.5 py-1 rounded bg-cyan-950/40 text-cyan-400 border border-cyan-500/10 text-[10px] font-bold">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <button 
                                onClick={() => {
                                    setScheduleAlumni(activeAlumniProfile);
                                    setActiveAlumniProfile(null);
                                }}
                                className="primary-btn mt-6"
                            >
                                Schedule Mentorship Slot
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* 2. Chat/Message Modal */}
            {messageAlumni && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
                    <div className="w-full max-w-lg glass-panel p-6 rounded-3xl animate-slide-up relative flex flex-col h-[550px] border border-cyan-500/15">
                        {/* Modal Header */}
                        <div className="flex items-center gap-3 border-b border-cyan-500/10 pb-4 mb-4 relative pr-10">
                            <img src={messageAlumni.img} className="w-10 h-10 rounded-full object-cover border border-cyan-400/25" alt={messageAlumni.name} />
                            <div>
                                <h4 className="text-sm font-bold text-white m-0 leading-tight">{messageAlumni.name}</h4>
                                <p className="text-[9px] text-slate-400 m-0 truncate mt-0.5">{messageAlumni.role} @ {messageAlumni.company}</p>
                            </div>
                            <button 
                                onClick={() => setMessageAlumni(null)}
                                className="absolute top-1 right-0 p-1.5 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Chat History log */}
                        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1 flex flex-col">
                            {(chatLogs[messageAlumni.id] || []).map((msg) => (
                                <div 
                                    key={msg.id}
                                    className={`flex max-w-[80%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse bg-gradient-to-r from-cyan-600 to-sky-600 rounded-tr-sm' : 'mr-auto bg-black/30 border border-cyan-500/5 rounded-tl-sm'} rounded-2xl p-3.5 text-xs text-slate-200 shadow-md`}
                                >
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        {/* Chat form input */}
                        <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-cyan-500/10 pt-4 mt-auto">
                            <input 
                                type="text"
                                placeholder="Type your message..."
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                className="flex-1 bg-black/25 border border-cyan-500/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500/35 transition-all"
                            />
                            <button 
                                type="submit"
                                disabled={!messageInput.trim()}
                                className="w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 text-white flex items-center justify-center cursor-pointer transition-all disabled:opacity-40"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* 3. Book Mentorship Modal */}
            {scheduleAlumni && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
                    <div className="w-full max-w-md glass-panel p-8 rounded-3xl animate-slide-up relative">
                        <button 
                            onClick={() => setScheduleAlumni(null)}
                            className="absolute top-6 right-6 p-1.5 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-2">Book Mentorship Slot</h3>
                        <p className="text-xs text-slate-400 mb-6">Schedule a 1-on-1 session with <strong>{scheduleAlumni.name}</strong> for career guidance or portfolio reviews.</p>
                        
                        <form onSubmit={handleConfirmSchedule} className="space-y-4">
                            <div className="input-group">
                                <label>Date and Time</label>
                                <div className="input-wrapper">
                                    <input 
                                        type="datetime-local" 
                                        required 
                                        value={scheduleDate}
                                        onChange={(e) => setScheduleDate(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Topic of Discussion</label>
                                <div className="input-wrapper">
                                    <select 
                                        value={scheduleTopic} 
                                        onChange={(e) => setScheduleTopic(e.target.value)}
                                    >
                                        <option value="Career Roadmap">Career Roadmap & AMA</option>
                                        <option value="Mock Coding Interview">Mock SDE Coding Interview</option>
                                        <option value="Resume Review">Resume & Project Portfolio Review</option>
                                        <option value="System Design Review">Advanced System Design AMA</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="primary-btn mt-6">
                                Confirm Mentorship Slot
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AlumniPage;
