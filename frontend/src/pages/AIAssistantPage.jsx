import React, { useState, useRef, useEffect } from 'react';
import { 
    Bot, 
    Send, 
    Sparkles, 
    Lightbulb, 
    Code2, 
    Terminal, 
    Bug, 
    User,
    ArrowRight
} from 'lucide-react';
import { sendChatMessage } from '../services/api';
import { useToast } from '../components/Toast';

const AIAssistantPage = () => {
    const { showToast } = useToast();
    const [messages, setMessages] = useState([
        {
            id: 'init',
            sender: 'ai',
            text: 'Hello! I am your CampusConnect AI Assistant. I am backed by the Groq LLaMA-3 model, so I can help you explain complex code, suggest algorithms, generate hackathon project ideas, or debug code errors. What are we building today?'
        }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef(null);

    const promptSuggestions = [
        {
            id: 'explain',
            label: 'Explain Code',
            icon: Code2,
            prompt: 'Explain the runtime complexity and logic of this binary search code:\n\n```python\ndef binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n```'
        },
        {
            id: 'algo',
            label: 'Suggest Algorithm',
            icon: Terminal,
            prompt: 'Design an efficient algorithm to find the lowest common ancestor (LCA) in a binary tree.'
        },
        {
            id: 'ideas',
            label: 'Project Ideas',
            icon: Lightbulb,
            prompt: 'Suggest 3 unique, advanced final year project ideas in Computer Science combining AI and Web Development.'
        },
        {
            id: 'debug',
            label: 'Debug Code',
            icon: Bug,
            prompt: 'Find the bug in this React state hook updates:\n\n```javascript\nconst handleIncrement = () => {\n  setCount(count + 1);\n  console.log("Count is now: ", count); // Why is this printing old count?\n};\n```'
        }
    ];

    useEffect(() => {
        // Auto scroll to bottom
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const handlePromptClick = (promptText) => {
        setInput(promptText);
        showToast('Template SDE prompt selected!', 'info');
    };

    const handleSend = async (e) => {
        e.preventDefault();
        const text = input.trim();
        if (!text || loading) return;

        // Append user message
        const userMsg = {
            id: 'user_' + Date.now(),
            sender: 'user',
            text
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            // Make real API call to backend
            const response = await sendChatMessage(text);
            
            const aiMsg = {
                id: 'ai_' + Date.now(),
                sender: 'ai',
                text: response.data.reply
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error('Error fetching chat response:', error);
            
            // Fallback response if backend is not started or Groq fails
            const fallbackMsg = {
                id: 'ai_err_' + Date.now(),
                sender: 'ai',
                text: 'System Note: I am currently unable to connect to the backend Groq service. Please make sure the backend Node.js server is running on port 5000.\n\nHere is a simulated response:\nThat is a great question! For SDE roles, we highly recommend focusing on clean MVC design patterns, robust database normalization (3NF), and proper API routing proxy filters. Try checking the placement preps dashboard or scheduling an alumni mock session!'
            };
            setMessages(prev => [...prev, fallbackMsg]);
            showToast('Backend connection failed. Using simulation fallback.', 'warning');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <header className="page-header">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-sky-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
                        <Bot className="w-7 h-7" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white m-0 flex items-center">
                            AI Chat Assistant
                            <span className="ai-badge">LLaMA 3</span>
                        </h1>
                        <p className="text-slate-400 m-0 mt-1">Get real-time answers for coding, design architectures, and placement strategies.</p>
                    </div>
                </div>
            </header>

            {/* Prompt Template Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {promptSuggestions.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => handlePromptClick(item.prompt)}
                            className="glass-panel p-4 rounded-2xl text-left cursor-pointer hover:border-cyan-500/25 transition-all group flex flex-col justify-between items-start gap-4 border border-cyan-500/5 bg-black/10"
                        >
                            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/20 transition-all shrink-0">
                                <IconComponent className="w-4.5 h-4.5" />
                            </div>
                            <div className="flex justify-between items-center w-full">
                                <span className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">{item.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Chat Box Container */}
            <div className="glass-panel p-6 rounded-3xl chat-container flex flex-col justify-between bg-black/15">
                {/* Chat History */}
                <div className="chat-history flex-1 overflow-y-auto space-y-6 mb-4 pr-2">
                    {messages.map((msg) => (
                        <div 
                            key={msg.id}
                            className={`flex gap-4 max-w-[85%] ${
                                msg.sender === 'user' ? 'ml-auto flex-row-reverse text-right' : 'mr-auto text-left'
                            }`}
                        >
                            {/* Avatar */}
                            <div className={`avatar shadow-md ${
                                msg.sender === 'user' 
                                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                                    : 'bg-gradient-to-tr from-cyan-500 to-sky-500 text-white'
                            }`}>
                                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 animate-pulse" />}
                            </div>

                            {/* Message Bubble */}
                            <div>
                                <div className={`text-[10px] uppercase font-bold tracking-wider mb-1.5 text-slate-500 ${
                                    msg.sender === 'user' ? 'text-right' : 'text-left'
                                }`}>
                                    {msg.sender === 'user' ? 'You' : 'AI Companion'}
                                </div>
                                <div className={`message text-slate-200 text-sm font-medium ${
                                    msg.sender === 'user' 
                                        ? 'bg-gradient-to-r from-cyan-600/90 to-sky-600/90 border-cyan-500/30' 
                                        : 'bg-black/30 border-cyan-500/5'
                                } shadow-md leading-relaxed whitespace-pre-wrap`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Loader */}
                    {loading && (
                        <div className="flex gap-4 max-w-[85%] mr-auto text-left">
                            <div className="avatar bg-gradient-to-tr from-cyan-500 to-sky-500 text-white shadow-md">
                                <Bot className="w-5 h-5 animate-pulse" />
                            </div>
                            <div>
                                <div className="text-[10px] uppercase font-bold tracking-wider mb-1.5 text-slate-500">AI Companion</div>
                                <div className="bg-black/35 rounded-2xl rounded-tl-sm p-4 border border-cyan-500/10 shadow-md flex items-center gap-2 w-fit">
                                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0s' }}></div>
                                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    <span className="text-xs text-slate-400 font-semibold ml-2">Thinking...</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="chat-input-area mt-auto">
                    <div className="flex gap-3">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend(e);
                                }
                            }}
                            placeholder="Ask me anything... (Press Enter to Send)"
                            rows="2"
                            className="flex-1 bg-black/25 border border-cyan-500/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-cyan-500/35 transition-all resize-none placeholder-slate-500"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || loading}
                            className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-white flex items-center justify-center cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed self-end shrink-0 shadow-lg shadow-cyan-500/10"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AIAssistantPage;
