import React, { useState, useEffect } from 'react';
import { 
    Send, 
    ThumbsUp, 
    MessageSquare, 
    Share2, 
    Sparkles, 
    TrendingUp, 
    UserPlus, 
    MoreHorizontal,
    PlusCircle,
    UserCheck,
    ArrowRight
} from 'lucide-react';
import { useToast } from '../components/Toast';

const DashboardPage = ({ user }) => {
    const { showToast } = useToast();
    const [postInput, setPostInput] = useState('');
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Ananya Sen',
            role: 'Alumni • Software Engineer at Google',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
            time: '2 hours ago',
            content: 'Excited to mentor students for the upcoming Google Summer of Code! If anyone is working on React or Node.js microservices, feel free to schedule a session under Alumni Connect. Let\'s optimize those system architectures!',
            likes: 24,
            liked: false,
            comments: [
                { author: 'Rahul Verma', content: 'Scheduled a session! Can\'t wait to discuss system designs.' }
            ],
            showComments: false,
            commentInput: ''
        },
        {
            id: 2,
            author: 'Prof. Rajesh Gowda',
            role: 'HOD, Computer Science',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
            time: '5 hours ago',
            content: 'Congratulations to the team "CampusConnect AI" for securing the first runner-up position in the National Level Hackathon! Their integration of AI tools for campus collaboration stood out immensely.',
            likes: 56,
            liked: false,
            comments: [],
            showComments: false,
            commentInput: ''
        },
        {
            id: 3,
            author: 'Dev Shah',
            role: 'Student • CSE Senior',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
            time: '1 day ago',
            content: 'Just used the new AI Mock Interview System voice mode for an Amazon SDE-1 mock interview. The Groq API response time is incredibly fast, and the specific feedback on my microservices explanation was spot-on. Highly recommend everyone to try it!',
            likes: 18,
            liked: false,
            comments: [],
            showComments: false,
            commentInput: ''
        }
    ]);

    const [trends] = useState([
        { tag: '#GSoC2026', posts: '124 posts' },
        { tag: '#GroqLLM', posts: '85 posts' },
        { tag: '#SystemDesign', posts: '96 posts' },
        { tag: '#PlacementPrep', posts: '150 posts' }
    ]);

    const [suggestedPeers, setSuggestedPeers] = useState([
        { id: 1, name: 'Siddharth Roy', role: 'CSE Junior', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150', connected: false },
        { id: 2, name: 'Neha Patil', role: 'ISE Senior', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150', connected: false }
    ]);

    const [aiTip, setAiTip] = useState('Based on your interest in Machine Learning, you have 2 pending alumni connect recommendations from Google SDE mentors.');

    const handleCreatePost = (e) => {
        e.preventDefault();
        if (!postInput.trim()) return;

        const newPost = {
            id: Date.now(),
            author: user ? user.name : 'You',
            role: user ? `${user.role} • Active Member` : 'Student',
            avatar: user ? user.avatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
            time: 'Just now',
            content: postInput,
            likes: 0,
            liked: false,
            comments: [],
            showComments: false,
            commentInput: ''
        };

        setPosts([newPost, ...posts]);
        setPostInput('');
        showToast('Post created and shared with network!', 'success');
    };

    const handleLike = (id) => {
        setPosts(posts.map(p => {
            if (p.id === id) {
                return {
                    ...p,
                    liked: !p.liked,
                    likes: p.liked ? p.likes - 1 : p.likes + 1
                };
            }
            return p;
        }));
    };

    const handleToggleComments = (id) => {
        setPosts(posts.map(p => {
            if (p.id === id) {
                return { ...p, showComments: !p.showComments };
            }
            return p;
        }));
    };

    const handleCommentSubmit = (e, id) => {
        e.preventDefault();
        setPosts(posts.map(p => {
            if (p.id === id) {
                if (!p.commentInput.trim()) return p;
                const newComment = {
                    author: user ? user.name : 'You',
                    content: p.commentInput
                };
                showToast('Comment posted successfully!', 'success');
                return {
                    ...p,
                    comments: [...p.comments, newComment],
                    commentInput: ''
                };
            }
            return p;
        }));
    };

    const handleCommentInputChange = (val, id) => {
        setPosts(posts.map(p => {
            if (p.id === id) {
                return { ...p, commentInput: val };
            }
            return p;
        }));
    };

    const handleConnect = (peerId) => {
        setSuggestedPeers(suggestedPeers.map(p => {
            if (p.id === peerId) {
                const state = !p.connected;
                showToast(state ? `Connection request sent to ${p.name}!` : `Cancelled request to ${p.name}`, 'success');
                return { ...p, connected: state };
            }
            return p;
        }));
    };

    return (
        <div className="w-full">
            <header className="page-header">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">Welcome, {user ? user.name.split(' ')[0] : 'Innovator'}</h1>
                    <p className="text-slate-400 m-0 mt-1">Here is what is happening in your college network today.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Feed & Post Creation */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Create Post Card */}
                    <div className="glass-panel p-5 rounded-3xl">
                        <form onSubmit={handleCreatePost}>
                            <div className="flex gap-4">
                                <img 
                                    src={user ? user.avatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
                                    className="w-11 h-11 rounded-full object-cover border border-cyan-500/20" 
                                    alt="You" 
                                />
                                <div className="flex-1">
                                    <textarea
                                        value={postInput}
                                        onChange={(e) => setPostInput(e.target.value)}
                                        placeholder="Share a hackathon idea, project milestone, or query..."
                                        rows="3"
                                        className="w-full bg-black/20 border border-cyan-500/10 rounded-2xl p-4 text-white placeholder-slate-500 outline-none focus:border-cyan-500/35 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm resize-none"
                                    />
                                    <div className="flex justify-between items-center mt-3">
                                        <span className="text-xs text-slate-500 font-medium">Keep it supportive and insightful.</span>
                                        <button
                                            type="submit"
                                            disabled={!postInput.trim()}
                                            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-cyan-500/10"
                                        >
                                            <Send className="w-3.5 h-3.5" /> Share Post
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Posts Feed */}
                    <div className="space-y-6">
                        {posts.map((post) => (
                            <div 
                                key={post.id} 
                                className="glass-panel p-5 rounded-3xl border border-cyan-500/5 hover:border-cyan-500/15 transition-all"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex gap-3">
                                        <img 
                                            src={post.avatar} 
                                            className="w-10 h-10 rounded-full border border-cyan-500/10 object-cover" 
                                            alt={post.author} 
                                        />
                                        <div>
                                            <h4 className="text-sm font-bold text-white m-0 leading-tight">{post.author}</h4>
                                            <p className="text-[11px] text-slate-400 m-0 mt-0.5">{post.role} • {post.time}</p>
                                        </div>
                                    </div>
                                    <button className="text-slate-500 hover:text-white bg-transparent border-none cursor-pointer">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="mb-4">
                                    <p className="text-sm text-slate-300 m-0 leading-relaxed white-space-pre-line">
                                        {post.content}
                                    </p>
                                </div>

                                <div className="flex items-center gap-6 pt-3 border-t border-cyan-500/5">
                                    <button 
                                        onClick={() => handleLike(post.id)}
                                        className={`flex items-center gap-2 text-xs font-semibold transition-all border-none bg-transparent cursor-pointer ${
                                            post.liked ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'
                                        }`}
                                    >
                                        <ThumbsUp className={`w-4 h-4 ${post.liked ? 'fill-cyan-400/20' : ''}`} />
                                        <span>{post.likes} Likes</span>
                                    </button>
                                    <button 
                                        onClick={() => handleToggleComments(post.id)}
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors border-none bg-transparent cursor-pointer"
                                    >
                                        <MessageSquare className="w-4 h-4" />
                                        <span>{post.comments.length} Comments</span>
                                    </button>
                                    <button className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors border-none bg-transparent cursor-pointer">
                                        <Share2 className="w-4 h-4" />
                                        <span>Share</span>
                                    </button>
                                </div>

                                {/* Comments Section */}
                                {post.showComments && (
                                    <div className="mt-4 pt-4 border-t border-cyan-500/5 space-y-4">
                                        {/* Write Comment */}
                                        <form onSubmit={(e) => handleCommentSubmit(e, post.id)} className="flex gap-3">
                                            <img 
                                                src={user ? user.avatar : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
                                                className="w-8 h-8 rounded-full border border-cyan-500/10 object-cover" 
                                                alt="You" 
                                            />
                                            <div className="flex-1 flex bg-black/35 rounded-xl border border-cyan-500/10 overflow-hidden pr-2 items-center">
                                                <input 
                                                    type="text" 
                                                    placeholder="Write a comment..." 
                                                    value={post.commentInput}
                                                    onChange={(e) => handleCommentInputChange(e.target.value, post.id)}
                                                    className="w-full bg-transparent border-none text-xs outline-none text-white py-2 px-3 placeholder-slate-500"
                                                />
                                                <button 
                                                    type="submit"
                                                    disabled={!post.commentInput.trim()}
                                                    className="text-cyan-400 hover:text-cyan-300 disabled:opacity-30 bg-transparent border-none cursor-pointer"
                                                >
                                                    <Send className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </form>

                                        {/* Comments List */}
                                        <div className="space-y-3">
                                            {post.comments.map((comment, index) => (
                                                <div key={index} className="flex gap-3 bg-black/10 rounded-2xl p-3 border border-cyan-500/5">
                                                    <div className="flex-1">
                                                        <h5 className="text-xs font-bold text-white m-0 leading-none">{comment.author}</h5>
                                                        <p className="text-xs text-slate-300 m-0 mt-1">{comment.content}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side Widgets */}
                <div className="space-y-6">
                    {/* AI Smart Suggestion Card */}
                    <div className="glass-panel p-5 rounded-3xl border border-cyan-500/10 relative overflow-hidden bg-gradient-to-br from-cyan-950/20 via-black/10 to-sky-950/20">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl"></div>
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider m-0">AI Career Assistant</h3>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed m-0">
                            {aiTip}
                        </p>
                        <a 
                            href="/assistant" 
                            className="mt-4 text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.pathname = '/assistant';
                            }}
                        >
                            Ask Assistant <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    {/* Trending Topics */}
                    <div className="glass-panel p-5 rounded-3xl border border-cyan-500/5">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp className="w-4 h-4 text-cyan-400" />
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider m-0">Trending in College</h3>
                        </div>
                        <div className="space-y-3">
                            {trends.map((t, idx) => (
                                <div key={idx} className="flex justify-between items-center py-1.5 border-b border-cyan-500/5 last:border-0">
                                    <span className="text-xs font-semibold text-slate-200 cursor-pointer hover:text-cyan-400 transition-colors">{t.tag}</span>
                                    <span className="text-[10px] text-slate-500 font-medium">{t.posts}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Suggested Peers */}
                    <div className="glass-panel p-5 rounded-3xl border border-cyan-500/5">
                        <div className="flex items-center gap-2 mb-4">
                            <UserPlus className="w-4 h-4 text-cyan-400" />
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider m-0">Suggested to Connect</h3>
                        </div>
                        <div className="space-y-4">
                            {suggestedPeers.map((peer) => (
                                <div key={peer.id} className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <img 
                                            src={peer.avatar} 
                                            className="w-9 h-9 rounded-full object-cover border border-cyan-500/10" 
                                            alt={peer.name} 
                                        />
                                        <div className="min-w-0">
                                            <h4 className="text-xs font-bold text-white m-0 truncate leading-tight">{peer.name}</h4>
                                            <p className="text-[10px] text-slate-500 m-0 truncate mt-0.5">{peer.role}</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleConnect(peer.id)}
                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all shrink-0 ${
                                            peer.connected 
                                                ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/20' 
                                                : 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white'
                                        }`}
                                    >
                                        {peer.connected ? <UserCheck className="w-3.5 h-3.5 inline" /> : 'Connect'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
