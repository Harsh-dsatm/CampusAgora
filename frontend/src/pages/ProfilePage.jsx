import React, { useState, useEffect } from 'react';
import { 
    Edit3, 
    Plus, 
    Trophy, 
    GraduationCap, 
    Code, 
    Heart, 
    X, 
    MapPin, 
    Globe, 
    Trash2,
    Briefcase
} from 'lucide-react';
import { useToast } from '../components/Toast';

const ProfilePage = ({ user }) => {
    const { showToast } = useToast();
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [projectModalOpen, setProjectModalOpen] = useState(false);

    // Initial Profile State
    const defaultProfile = {
        basicInfo: {
            name: user ? user.name : "John Smith",
            title: user && user.role === 'alumni' ? "Software Engineer at Google • Alumni" : "Computer Science • Senior",
            bio: "Passionate about AI/ML and full-stack development. Always excited to learn new technologies and collaborate on innovative projects.",
            location: user && user.role === 'alumni' ? "San Francisco, CA" : "Boston, MA",
            website: "portfolio.dev"
        },
        skills: ["Machine Learning", "React", "Python", "Node.js", "TensorFlow", "AWS", "Docker", "MongoDB"],
        achievements: [
            { id: "a1", icon: Trophy, bg: "bg-amber-500/10 text-amber-400 border border-amber-500/20", title: "Top Contributor", desc: "50+ helpful feed posts" },
            { id: "a2", icon: GraduationCap, bg: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20", title: "Research Star", desc: "Published 3 NLP papers" }
        ],
        projects: [
            { id: "p1", title: "AI Chatbot Platform", desc: "Built an intelligent chatbot using NLP and transformer models", stack: ["Python", "TensorFlow", "React"], likes: 45 },
            { id: "p2", title: "E-Commerce Platform", desc: "Full-stack e-commerce solution with payment integration", stack: ["React", "Node.js", "MongoDB"], likes: 32 }
        ]
    };

    // Load from local storage
    const [profile, setProfile] = useState(() => {
        const stored = localStorage.getItem('CampusConnect_ProfileState');
        return stored ? JSON.parse(stored) : defaultProfile;
    });

    useEffect(() => {
        localStorage.setItem('CampusConnect_ProfileState', JSON.stringify(profile));
    }, [profile]);

    // Skill inputs
    const [newSkillInput, setNewSkillInput] = useState('');

    // Edit profile inputs
    const [editName, setEditName] = useState(profile.basicInfo.name);
    const [editTitle, setEditTitle] = useState(profile.basicInfo.title);
    const [editBio, setEditBio] = useState(profile.basicInfo.bio);
    const [editLocation, setEditLocation] = useState(profile.basicInfo.location);
    const [editWebsite, setEditWebsite] = useState(profile.basicInfo.website);

    // New project inputs
    const [projTitle, setProjTitle] = useState('');
    const [projDesc, setProjDesc] = useState('');
    const [projStack, setProjStack] = useState('');

    const handleSaveProfile = (e) => {
        e.preventDefault();
        setProfile({
            ...profile,
            basicInfo: {
                name: editName,
                title: editTitle,
                bio: editBio,
                location: editLocation,
                website: editWebsite
            }
        });
        setEditModalOpen(false);
        showToast('Profile updated successfully!', 'success');
    };

    const handleAddSkill = (e) => {
        e.preventDefault();
        const skill = newSkillInput.trim();
        if (!skill) return;

        if (profile.skills.some(s => s.toLowerCase() === skill.toLowerCase())) {
            showToast('Skill already exists!', 'warning');
            return;
        }

        setProfile({
            ...profile,
            skills: [...profile.skills, skill]
        });
        setNewSkillInput('');
        showToast('Skill added!', 'success');
    };

    const handleDeleteSkill = (idx) => {
        setProfile({
            ...profile,
            skills: profile.skills.filter((_, i) => i !== idx)
        });
        showToast('Skill removed!', 'success');
    };

    const handleAddProject = (e) => {
        e.preventDefault();
        if (!projTitle.trim() || !projDesc.trim()) {
            showToast('Title and description are required', 'error');
            return;
        }

        const newProject = {
            id: 'p_' + Date.now(),
            title: projTitle,
            desc: projDesc,
            stack: projStack.split(',').map(s => s.trim()).filter(Boolean),
            likes: 0
        };

        setProfile({
            ...profile,
            projects: [newProject, ...profile.projects]
        });

        // Reset
        setProjTitle('');
        setProjDesc('');
        setProjStack('');
        setProjectModalOpen(false);
        showToast('Project added to portfolio!', 'success');
    };

    return (
        <div className="w-full">
            <header className="page-header">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">My Portfolio</h1>
                    <p className="text-slate-400 m-0 mt-1">Manage your academic profile, skill-sets, and personal projects.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Panel: Basic Info, Bio, Skills */}
                <div className="space-y-6">
                    {/* Basic Info Card */}
                    <div className="glass-panel p-6 rounded-3xl relative">
                        <button 
                            onClick={() => {
                                setEditName(profile.basicInfo.name);
                                setEditTitle(profile.basicInfo.title);
                                setEditBio(profile.basicInfo.bio);
                                setEditLocation(profile.basicInfo.location);
                                setEditWebsite(profile.basicInfo.website);
                                setEditModalOpen(true);
                            }}
                            className="absolute top-5 right-5 p-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-xl transition-all cursor-pointer border-none"
                            title="Edit Profile"
                        >
                            <Edit3 className="w-4 h-4" />
                        </button>

                        <div className="flex flex-col items-center text-center mt-4">
                            <img 
                                src={user ? user.avatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
                                className="w-24 h-24 rounded-full border-2 border-cyan-400 object-cover shadow-lg shadow-cyan-500/10 mb-4" 
                                alt={profile.basicInfo.name} 
                            />
                            <h2 className="text-xl font-bold text-white m-0 leading-tight">{profile.basicInfo.name}</h2>
                            <p className="text-xs text-cyan-400 font-semibold mt-1.5 px-3 py-1 bg-cyan-950/40 rounded-full border border-cyan-500/10">{profile.basicInfo.title}</p>
                            
                            <p className="text-sm text-slate-300 mt-5 leading-relaxed">
                                {profile.basicInfo.bio}
                            </p>

                            <div className="w-full flex flex-col gap-2.5 mt-6 border-t border-cyan-500/5 pt-5 text-left">
                                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                                    <MapPin className="w-4 h-4 text-cyan-400" />
                                    <span>{profile.basicInfo.location}</span>
                                </div>
                                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                                    <Globe className="w-4 h-4 text-cyan-400" />
                                    <a href="#" className="hover:text-cyan-300 transition-colors">{profile.basicInfo.website}</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Skills Card */}
                    <div className="glass-panel p-6 rounded-3xl">
                        <h3 className="text-base font-bold text-white mb-4 uppercase tracking-wider">Skills & Expertise</h3>
                        
                        {/* Add Skill form */}
                        <form onSubmit={handleAddSkill} className="flex gap-2 mb-4">
                            <input 
                                type="text"
                                placeholder="Add skill (e.g. React)..."
                                value={newSkillInput}
                                onChange={(e) => setNewSkillInput(e.target.value)}
                                className="flex-1 bg-black/20 border border-cyan-500/10 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500/35 transition-all"
                            />
                            <button 
                                type="submit"
                                className="p-2 bg-gradient-to-r from-cyan-500 to-sky-500 text-white rounded-xl cursor-pointer"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </form>

                        <div className="flex flex-wrap gap-2">
                            {profile.skills.map((skill, idx) => (
                                <span 
                                    key={idx} 
                                    className="group relative px-3 py-1.5 rounded-full bg-cyan-950/20 text-cyan-400 border border-cyan-500/10 font-medium text-xs flex items-center pr-7 hover:border-rose-500/30 hover:text-rose-400 transition-all"
                                >
                                    {skill}
                                    <button 
                                        onClick={() => handleDeleteSkill(idx)}
                                        className="absolute right-1.5 opacity-0 group-hover:opacity-100 p-0.5 rounded-full hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition-all border-none bg-transparent cursor-pointer flex items-center justify-center"
                                        title="Delete Skill"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Achievements, Projects */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Achievements grid */}
                    <div className="glass-panel p-6 rounded-3xl">
                        <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Achievements</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {profile.achievements.map((ach) => {
                                const IconComponent = ach.icon;
                                return (
                                    <div key={ach.id} className="flex items-center gap-4 p-4 bg-black/10 border border-cyan-500/5 rounded-2xl">
                                        <div className={`w-12 h-12 rounded-[16px] flex items-center justify-center shrink-0 ${ach.bg}`}>
                                            <IconComponent className="w-5 h-5 animate-pulse" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-[15px] m-0 leading-tight">{ach.title}</h4>
                                            <p className="text-[12px] text-slate-400 m-0 mt-1">{ach.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Projects portfolio */}
                    <div className="glass-panel p-6 rounded-3xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-base font-bold text-white uppercase tracking-wider m-0">Project Portfolio</h3>
                            <button 
                                onClick={() => setProjectModalOpen(true)}
                                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all shadow-md shadow-cyan-500/10"
                            >
                                <Plus className="w-4 h-4" /> Add Project
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {profile.projects.map((proj) => (
                                <div 
                                    key={proj.id} 
                                    className="p-6 rounded-[24px] bg-black/10 border border-cyan-500/5 flex flex-col justify-between h-full hover:border-cyan-500/20 transition-colors"
                                >
                                    <div>
                                        <h4 className="font-bold text-base text-white mb-2 leading-tight">{proj.title}</h4>
                                        <p className="text-xs text-slate-400 mb-5 leading-relaxed line-clamp-3">
                                            {proj.desc}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {proj.stack.map((s, idx) => (
                                                <span key={idx} className="px-3 py-1 rounded-full bg-cyan-950/20 text-cyan-400 border border-cyan-500/10 text-[10px] font-semibold">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-cyan-500/5">
                                        <span className="text-xs text-slate-400 flex items-center gap-1.5">
                                            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/10" />
                                            {proj.likes} Likes
                                        </span>
                                        <button className="text-cyan-400 font-bold bg-transparent border-none p-0 cursor-pointer flex items-center hover:text-cyan-300 transition-colors text-xs">
                                            View Project &rarr;
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            
            {/* Edit Profile Modal */}
            {editModalOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                    <div className="w-full max-w-lg glass-panel p-8 rounded-3xl animate-slide-up relative">
                        <button 
                            onClick={() => setEditModalOpen(false)}
                            className="absolute top-6 right-6 p-1.5 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-6">Edit Profile Info</h3>
                        <form onSubmit={handleSaveProfile} className="space-y-4">
                            <div className="input-group">
                                <label>Full Name</label>
                                <div className="input-wrapper">
                                    <input 
                                        type="text" 
                                        required 
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="pl-4" /* remove absolute padding constraints */
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Title / Status</label>
                                <div className="input-wrapper">
                                    <input 
                                        type="text" 
                                        required 
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Personal Bio</label>
                                <div className="input-wrapper">
                                    <textarea 
                                        value={editBio}
                                        onChange={(e) => setEditBio(e.target.value)}
                                        rows="3"
                                        className="w-full bg-black/25 border border-cyan-500/10 rounded-xl p-4 text-white text-sm outline-none focus:border-cyan-500/35 transition-all resize-none"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="input-group">
                                    <label>Location</label>
                                    <div className="input-wrapper">
                                        <input 
                                            type="text" 
                                            value={editLocation}
                                            onChange={(e) => setEditLocation(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label>Website</label>
                                    <div className="input-wrapper">
                                        <input 
                                            type="text" 
                                            value={editWebsite}
                                            onChange={(e) => setEditWebsite(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                            <button type="submit" className="primary-btn mt-4">
                                Save Profile Info
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Project Modal */}
            {projectModalOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                    <div className="w-full max-w-lg glass-panel p-8 rounded-3xl animate-slide-up relative">
                        <button 
                            onClick={() => setProjectModalOpen(false)}
                            className="absolute top-6 right-6 p-1.5 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-6">Add New Project</h3>
                        <form onSubmit={handleAddProject} className="space-y-4">
                            <div className="input-group">
                                <label>Project Title</label>
                                <div className="input-wrapper">
                                    <input 
                                        type="text" 
                                        required 
                                        placeholder="e.g. AI Interviewer"
                                        value={projTitle}
                                        onChange={(e) => setProjTitle(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Short Description</label>
                                <div className="input-wrapper">
                                    <textarea 
                                        required
                                        placeholder="Describe what the project does, key features, and accomplishments..."
                                        value={projDesc}
                                        onChange={(e) => setProjDesc(e.target.value)}
                                        rows="4"
                                        className="w-full bg-black/25 border border-cyan-500/10 rounded-xl p-4 text-white text-sm outline-none focus:border-cyan-500/35 transition-all resize-none"
                                    />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Tech Stack (Comma-separated)</label>
                                <div className="input-wrapper">
                                    <input 
                                        type="text" 
                                        placeholder="e.g. React, Node.js, Python, TensorFlow"
                                        value={projStack}
                                        onChange={(e) => setProjStack(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="primary-btn mt-4">
                                Publish Project to Portfolio
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
