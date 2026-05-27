import React, { useState } from 'react';
import { 
    Search, 
    Users, 
    X, 
    Calendar, 
    Phone, 
    User, 
    Check, 
    Info, 
    ChevronRight,
    Sparkles 
} from 'lucide-react';
import { useToast } from '../components/Toast';

const ClubsPage = () => {
    const { showToast } = useToast();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [activeClub, setActiveClub] = useState(null);

    const [clubs, setClubs] = useState([
        {
            id: 1,
            name: 'AI Research Club',
            domain: 'Technical',
            desc: 'Exploring the frontiers of Machine Learning, Deep Learning, and NLP. We host weekly workshops, journal clubs, and collaborative Kaggle projects.',
            head: 'Prof. Rajesh Gowda',
            contact: '+91 98765 43210 • ai-club@college.edu',
            members: '124',
            status: 'not_joined',
            events: [
                'NLP Bootcamp (Coming Saturday at 10:00 AM)',
                'Guest Lecture: LLMs in production (May 28 at 2:30 PM)',
                'Hackathon: Generative AI on Edge (June 5-7)'
            ],
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400'
        },
        {
            id: 2,
            name: 'Full Stack Developers Guild',
            domain: 'Technical',
            desc: 'Bridging frontend aesthetics and backend scalability. We focus on modern web stacks (MERN, Jamstack, Next.js), hosting weekly build-alongs.',
            head: 'Dev Shah (SDE Lead)',
            contact: '+91 87654 32109 • webdevs@college.edu',
            members: '185',
            status: 'joined',
            events: [
                'Workshop: React 19 and Server Actions (Thursday at 6:00 PM)',
                'Deploying Serverless APIs on Vercel (June 2)',
                'Summer Internship Cohort starts (June 10)'
            ],
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400'
        },
        {
            id: 3,
            name: 'Campus Placement & Prep Cell',
            domain: 'Career',
            desc: 'Dedicated to SDE internship and placement prep. We conduct mock coding tests, resume reviews, and invite corporate alumni for AMA sessions.',
            head: 'Mrs. Shruthi Sharma',
            contact: '+91 76543 21098 • placements@college.edu',
            members: '320',
            status: 'joined',
            events: [
                'Amazon & Microsoft SDE AMAs (This Friday at 4:00 PM)',
                'Weekly Leetcode Contest discussion (Saturday at 4:00 PM)',
                'HR Mock Interview Marathon (May 30)'
            ],
            image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400'
        },
        {
            id: 4,
            name: 'Robotics & Embedded Leagues',
            domain: 'Technical',
            desc: 'Building autonomous machines, UAVs, and IoT systems. We combine electronics, ROS frameworks, and mechanical systems for national events.',
            head: 'Dr. Anand Murthy',
            contact: '+91 65432 10987 • robotics@college.edu',
            members: '82',
            status: 'not_joined',
            events: [
                'Micro-controller basics with ESP32 (Wednesday at 3:00 PM)',
                'Simulating ROS in Gazebo (May 29)',
                'College Robo-Con (June 12)'
            ],
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400'
        },
        {
            id: 5,
            name: 'Alumni Mentorship Network',
            domain: 'Career',
            desc: 'Connecting ambitious students directly with experienced industry alumni. We co-organize career tracks, mock interviews, and referral opportunities.',
            head: 'Ananya Sen (Google)',
            contact: '+91 99887 76655 • alumni-connect@college.edu',
            members: '410',
            status: 'joined',
            events: [
                'System Design 101 with Google Engineers (Sunday at 11:00 AM)',
                'Resume Shortlisting Walkthrough (May 31)',
                '1-on-1 SDE Mentorship Cohort 4 launch (June 8)'
            ],
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
        },
        {
            id: 6,
            name: 'Eco-Sustain Club',
            domain: 'Cultural',
            desc: 'Fostering green initiatives on campus. We organize cleanup campaigns, tree plantations, and policy projects to transition college to zero-waste.',
            head: 'Prof. Geetha Roy',
            contact: '+91 54321 09876 • ecosustain@college.edu',
            members: '96',
            status: 'not_joined',
            events: [
                'Zero-Waste Campus Proposal review (Monday at 4:30 PM)',
                'Nursery plantation drive (May 30)',
                'World Environment Day summit (June 5)'
            ],
            image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400'
        }
    ]);

    const handleJoinClub = (id) => {
        setClubs(clubs.map(c => {
            if (c.id === id) {
                if (c.status === 'joined') {
                    showToast(`Left ${c.name}`, 'info');
                    return { ...c, status: 'not_joined', members: String(parseInt(c.members) - 1) };
                } else {
                    showToast(`Successfully joined ${c.name}!`, 'success');
                    return { ...c, status: 'joined', members: String(parseInt(c.members) + 1) };
                }
            }
            return c;
        }));

        // If active modal is open, update its state too
        if (activeClub && activeClub.id === id) {
            setActiveClub(prev => ({
                ...prev,
                status: prev.status === 'joined' ? 'not_joined' : 'joined',
                members: prev.status === 'joined' ? String(parseInt(prev.members) - 1) : String(parseInt(prev.members) + 1)
            }));
        }
    };

    const categories = ['all', 'Technical', 'Career', 'Cultural'];

    const filteredClubs = clubs.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              c.desc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || c.domain === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="w-full">
            <header className="page-header">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">Clubs Hub</h1>
                    <p className="text-slate-400 m-0 mt-1">Explore, join, and collaborate with student-run and academic organizations.</p>
                </div>
            </header>

            {/* Filters and Search */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 bg-black/10 border border-cyan-500/5 p-4 rounded-3xl">
                {/* Search */}
                <div className="w-full md:w-96 flex bg-black/35 rounded-xl border border-cyan-500/10 items-center px-3.5 py-1">
                    <Search className="w-4 h-4 text-cyan-400 shrink-0 mr-2" />
                    <input 
                        type="text" 
                        placeholder="Search clubs, domains, topics..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent border-none text-xs outline-none text-white py-2 placeholder-slate-500"
                    />
                </div>

                {/* Categories */}
                <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                                selectedCategory === cat
                                    ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-md shadow-cyan-500/15'
                                    : 'bg-cyan-950/20 text-cyan-400 border border-cyan-500/10 hover:bg-cyan-500/10'
                            }`}
                        >
                            {cat === 'all' ? 'All Domains' : cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Clubs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClubs.map((club) => (
                    <div 
                        key={club.id}
                        onClick={() => setActiveClub(club)}
                        className="glass-panel overflow-hidden rounded-[24px] cursor-pointer group flex flex-col h-full border border-cyan-500/5 hover:border-cyan-500/15"
                    >
                        {/* Card Image banner */}
                        <div className="h-40 overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#16262d] to-transparent z-10"></div>
                            <img 
                                src={club.image} 
                                alt={club.name} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-4 left-4 z-25 text-[10px] font-extrabold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                                {club.domain}
                            </span>
                        </div>

                        {/* Card Info */}
                        <div className="p-6 flex-1 flex flex-col justify-between relative z-20">
                            <div>
                                <div className="flex justify-between items-start gap-2 mb-2">
                                    <h3 className="text-base font-bold text-white m-0 group-hover:text-cyan-400 transition-colors leading-tight">
                                        {club.name}
                                    </h3>
                                    {club.status === 'joined' && (
                                        <span className="text-[10px] font-bold px-2 py-0.5 bg-cyan-500/15 text-cyan-400 rounded border border-cyan-500/25 shrink-0 flex items-center gap-1">
                                            <Check className="w-3 h-3" /> Joined
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-slate-400 mb-5 leading-relaxed line-clamp-3">
                                    {club.desc}
                                </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-cyan-500/5 pt-4 mt-auto">
                                <span className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                                    <Users className="w-4 h-4 text-cyan-400" />
                                    {club.members} Members
                                </span>

                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleJoinClub(club.id);
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                                            club.status === 'joined'
                                                ? 'bg-black/40 text-slate-400 hover:text-rose-400 border border-cyan-500/5 hover:border-rose-500/20'
                                                : 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white'
                                        }`}
                                    >
                                        {club.status === 'joined' ? 'Leave' : 'Join'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Club Details Modal */}
            {activeClub && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="w-full max-w-2xl glass-panel overflow-hidden rounded-[24px] animate-slide-up relative flex flex-col md:flex-row border border-cyan-500/15 max-h-[90vh]">
                        {/* Image Panel */}
                        <div className="md:w-2/5 h-48 md:h-auto relative overflow-hidden shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#16262d] to-transparent z-10"></div>
                            <img 
                                src={activeClub.image} 
                                alt={activeClub.name} 
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Contents */}
                        <div className="p-8 flex-1 flex flex-col justify-between overflow-y-auto">
                            <button 
                                onClick={() => setActiveClub(null)}
                                className="absolute top-6 right-6 p-1.5 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer border-none bg-transparent"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div>
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/20">
                                    {activeClub.domain} Domain
                                </span>
                                <h3 className="text-xl font-bold text-white mt-3 mb-2 leading-tight">{activeClub.name}</h3>
                                <p className="text-xs text-slate-300 leading-relaxed mb-6 border-b border-cyan-500/5 pb-4">
                                    {activeClub.desc}
                                </p>

                                {/* Coordinator and contact details */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-3 text-xs text-slate-300">
                                        <User className="w-4 h-4 text-cyan-400 shrink-0" />
                                        <span><strong>Head Coordinator:</strong> {activeClub.head}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-slate-300">
                                        <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                                        <span><strong>Contact:</strong> {activeClub.contact}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-slate-300 border-b border-cyan-500/5 pb-4">
                                        <Users className="w-4 h-4 text-cyan-400 shrink-0" />
                                        <span><strong>Club Size:</strong> {activeClub.members} Active Members</span>
                                    </div>
                                </div>

                                {/* Events List */}
                                <div className="space-y-2.5">
                                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                                        <Calendar className="w-4 h-4 text-cyan-400" />
                                        Scheduled Club Activities
                                    </h4>
                                    <ul className="list-none p-0 m-0 space-y-2">
                                        {activeClub.events.map((ev, idx) => (
                                            <li 
                                                key={idx}
                                                className="text-[11px] text-slate-300 bg-black/20 border border-cyan-500/5 rounded-lg p-2.5 flex items-center gap-2"
                                            >
                                                <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                                <span>{ev}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Action Button */}
                            <div className="mt-8 pt-4 border-t border-cyan-500/5 flex gap-3">
                                <button 
                                    onClick={() => handleJoinClub(activeClub.id)}
                                    className={`flex-1 py-3 text-xs font-bold rounded-xl cursor-pointer transition-all shadow-md ${
                                        activeClub.status === 'joined'
                                            ? 'bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20'
                                            : 'bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white shadow-cyan-500/15'
                                    }`}
                                >
                                    {activeClub.status === 'joined' ? 'Leave Club' : 'Join Club'}
                                </button>
                                <button 
                                    onClick={() => setActiveClub(null)}
                                    className="px-5 py-3 bg-black/40 hover:bg-black/60 border border-cyan-500/5 hover:border-cyan-500/25 text-slate-300 font-bold rounded-xl cursor-pointer text-xs"
                                >
                                    Close Details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClubsPage;
