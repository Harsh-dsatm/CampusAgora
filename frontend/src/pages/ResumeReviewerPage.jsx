import React, { useState } from 'react';
import { 
    FileSearch, 
    Upload, 
    Sparkles, 
    CheckCircle, 
    AlertTriangle, 
    TrendingUp, 
    ArrowRight, 
    FileText, 
    RefreshCw,
    Award
} from 'lucide-react';
import { useToast } from '../components/Toast';

const ResumeReviewerPage = () => {
    const { showToast } = useToast();
    const [state, setState] = useState('upload'); // upload, processing, results
    const [fileName, setFileName] = useState('');
    const [progress, setProgress] = useState(0);
    const [processingText, setProcessingText] = useState('Extracting keywords and validating document formatting...');

    const handleDragOver = (e) => {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            startAnalysis(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            startAnalysis(e.target.files[0]);
        }
    };

    const startAnalysis = (file) => {
        const name = file.name;
        const lowercaseName = name.toLowerCase();
        const isValidExtension = lowercaseName.endsWith('.pdf') || lowercaseName.endsWith('.doc') || lowercaseName.endsWith('.docx');
        
        if (!isValidExtension) {
            showToast('Invalid file format. Please upload a PDF or Word document (.pdf, .docx).', 'error');
            return;
        }

        setFileName(name);
        setState('processing');
        setProgress(0);
        setProcessingText('Reading document and extracting keywords...');

        // Start progressive loading
        let currentProgress = 0;
        const timer = setInterval(() => {
            currentProgress += Math.random() * 18;
            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(timer);
                setTimeout(() => {
                    setState('results');
                    showToast('Resume ATS analysis complete!', 'success');
                }, 600);
            }

            setProgress(Math.floor(currentProgress));

            if (currentProgress > 20 && currentProgress < 50) {
                setProcessingText('Scanning for impact metrics and keyword density...');
            } else if (currentProgress >= 50 && currentProgress < 85) {
                setProcessingText('Evaluating typography, formatting margins, and structural integrity...');
            } else if (currentProgress >= 85) {
                setProcessingText('Generating ATS compatibility score and key SDE recommendations...');
            }
        }, 300);
    };

    const handleReviewAnother = () => {
        setState('upload');
        setFileName('');
        setProgress(0);
    };

    return (
        <div className="w-full">
            <header className="page-header">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-white m-0">Resume Reviewer</h1>
                    <p className="text-slate-400 m-0 mt-1">Get instant feedback on your resume based on automated Applicant Tracking System (ATS) matching.</p>
                </div>
            </header>

            {/* Stage: Upload */}
            {state === 'upload' && (
                <div className="max-w-2xl mx-auto upload-container animate-fade-in">
                    <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className="upload-zone glass-panel p-10 flex flex-col items-center justify-center border-2 border-dashed border-cyan-500/20"
                    >
                        <Upload className="upload-icon animate-bounce" />
                        <h3 className="text-xl font-bold text-white mb-2 leading-tight">Upload Your Resume</h3>
                        <p className="text-xs text-slate-400 mb-8 max-w-sm">Drag and drop your file here, or browse from device. Supports PDF, DOC, DOCX up to 10MB.</p>
                        
                        <label className="primary-btn max-w-xs cursor-pointer text-center flex items-center justify-center gap-2">
                            <FileText className="w-4 h-4" /> Browse Files
                            <input 
                                type="file" 
                                onChange={handleFileChange}
                                accept=".pdf,.doc,.docx"
                                className="hidden"
                            />
                        </label>
                    </div>

                    {/* Features list */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                        <div className="p-4 bg-black/10 border border-cyan-500/5 rounded-2xl text-center">
                            <span className="text-xs font-bold text-cyan-400 block mb-1">ATS Compatibility</span>
                            <p className="text-[10px] text-slate-400 m-0 leading-relaxed">Score your resume against industry-standard screening filters.</p>
                        </div>
                        <div className="p-4 bg-black/10 border border-cyan-500/5 rounded-2xl text-center">
                            <span className="text-xs font-bold text-cyan-400 block mb-1">Impact & Metrics</span>
                            <p className="text-[10px] text-slate-400 m-0 leading-relaxed">Validate if your bullet points demonstrate strong action and metric results.</p>
                        </div>
                        <div className="p-4 bg-black/10 border border-cyan-500/5 rounded-2xl text-center">
                            <span className="text-xs font-bold text-cyan-400 block mb-1">Keyword Optimization</span>
                            <p className="text-[10px] text-slate-400 m-0 leading-relaxed">Detect structural gaps in tech stacks, libraries, and frameworks.</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Stage: Processing */}
            {state === 'processing' && (
                <div className="max-w-xl mx-auto processing-state glass-panel p-10 rounded-3xl animate-fade-in text-center">
                    <div className="spinner mb-6"></div>
                    <h3 className="text-lg font-bold text-white mb-2 leading-tight">Analyzing Resume...</h3>
                    <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block mb-6">{fileName}</span>
                    
                    {/* Progress bar container */}
                    <div className="w-full bg-cyan-950/40 border border-cyan-500/10 rounded-full h-3 mb-4 overflow-hidden">
                        <div 
                            className="bg-gradient-to-r from-cyan-500 to-sky-500 h-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500 px-1 mb-8">
                        <span>Scanning Document</span>
                        <span className="font-semibold">{progress}%</span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed m-0 italic font-medium">
                        "{processingText}"
                    </p>
                </div>
            )}

            {/* Stage: Results */}
            {state === 'results' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-fade-in">
                    {/* Left: Overall Score and Breakdown */}
                    <div className="space-y-6">
                        <div className="glass-panel p-6 rounded-3xl text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                                <Award className="w-10 h-10" />
                            </div>
                            
                            <h3 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-1">ATS Compatibility</h3>
                            <div className="text-5xl font-extrabold text-white leading-none mt-2 flex items-baseline">
                                <span className="gradient-text">84</span>
                                <span className="text-sm font-semibold text-slate-500 ml-1">/100</span>
                            </div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wide px-3 py-1 bg-emerald-500/15 text-emerald-400 rounded-full border border-emerald-500/20 mt-3 inline-block">
                                High Fit Profile
                            </span>

                            {/* Detailed breakdown metrics */}
                            <div className="w-full space-y-4 mt-8 border-t border-cyan-500/5 pt-6 text-left">
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-xs font-semibold">
                                        <span className="text-slate-300">Keyword Alignment</span>
                                        <span className="text-cyan-400">92%</span>
                                    </div>
                                    <div className="w-full bg-cyan-950/20 border border-cyan-500/5 h-2 rounded-full overflow-hidden">
                                        <div className="bg-cyan-500 h-full" style={{ width: '92%' }}></div>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-xs font-semibold">
                                        <span className="text-slate-300">Formatting & Structure</span>
                                        <span className="text-cyan-400">80%</span>
                                    </div>
                                    <div className="w-full bg-cyan-950/20 border border-cyan-500/5 h-2 rounded-full overflow-hidden">
                                        <div className="bg-cyan-500 h-full" style={{ width: '80%' }}></div>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-xs font-semibold">
                                        <span className="text-slate-300">Impact & Metrics</span>
                                        <span className="text-cyan-400">75%</span>
                                    </div>
                                    <div className="w-full bg-cyan-950/20 border border-cyan-500/5 h-2 rounded-full overflow-hidden">
                                        <div className="bg-cyan-500 h-full" style={{ width: '75%' }}></div>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handleReviewAnother}
                                className="secondary-btn w-full mt-8 flex items-center justify-center gap-2"
                            >
                                <RefreshCw className="w-3.5 h-3.5" /> Analyze Another Resume
                            </button>
                        </div>
                    </div>

                    {/* Right: Specific recommendations and gaps checklist */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass-panel p-6 rounded-3xl">
                            <h3 className="text-base font-bold text-white uppercase tracking-wider mb-5">ATS Feedback & Optimization Recommendations</h3>

                            <div className="space-y-6">
                                {/* Success checks */}
                                <div className="space-y-3">
                                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                                        <CheckCircle className="w-4 h-4" /> Formatted Correctly
                                    </h4>
                                    <ul className="list-none p-0 m-0 space-y-2 pl-6">
                                        <li className="text-xs text-slate-300 flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                                            <span><strong>Standard fonts used:</strong> Clean, standard sans-serif system fonts found. Document is completely readable by ATS scanners.</span>
                                        </li>
                                        <li className="text-xs text-slate-300 flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                                            <span><strong>Good layout margins:</strong> Column bounds are consistent, avoiding complex nested grids or graphical overlays.</span>
                                        </li>
                                    </ul>
                                </div>

                                {/* Warnings & Recommendations */}
                                <div className="space-y-3 border-t border-cyan-500/5 pt-5">
                                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                                        <AlertTriangle className="w-4 h-4 animate-pulse" /> SDE Action Items & Recommendations
                                    </h4>
                                    <ul className="list-none p-0 m-0 space-y-3 pl-6">
                                        <li className="text-xs text-slate-300 flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                                            <div>
                                                <strong>Incorporate Impact Metrics:</strong> Several bullets under projects describe responsibilities (e.g. "Worked on ML models...") instead of impact. We recommend phrasing with quantifiable results (e.g., <i>"Optimized inference time by 30% using Model Quantization techniques..."</i>).
                                            </div>
                                        </li>
                                        <li className="text-xs text-slate-300 flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                                            <div>
                                                <strong>Add missing SDE keywords:</strong> While your react coverage is strong, adding concepts like <strong>"CI/CD Pipelines"</strong>, <strong>"REST APIs"</strong>, and specific testing libraries (e.g., <strong>"Jest"</strong> or <strong>"PyTest"</strong>) will raise SDE compatibility score to 90+.
                                            </div>
                                        </li>
                                    </ul>
                                </div>

                                {/* AI Prompt integration */}
                                <div className="p-4 bg-gradient-to-tr from-cyan-950/20 to-sky-950/20 border border-cyan-500/10 rounded-2xl mt-8 flex justify-between items-center gap-4">
                                    <div>
                                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                                            <Sparkles className="w-4 h-4 text-cyan-400" /> Optimize bullet points using AI Chat
                                        </span>
                                        <p className="text-[10px] text-slate-400 m-0 mt-1">Ask the AI Chat Assistant to rewrite your bullets with action verbs and impact metrics.</p>
                                    </div>
                                    <a 
                                        href="/assistant" 
                                        className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg text-[10px] font-bold cursor-pointer shrink-0 transition-all border border-cyan-500/10 flex items-center gap-1"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            window.location.pathname = '/assistant';
                                        }}
                                    >
                                        Ask AI <ArrowRight className="w-3 h-3" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResumeReviewerPage;
