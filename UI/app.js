// Initialize Lucide Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    // === Navigation Logic ===
    const authView = document.getElementById('view-auth');
    const layoutView = document.getElementById('app-layout');

    const views = {
        'view-dashboard': document.getElementById('view-dashboard'),
        'view-feed': document.getElementById('view-feed') || document.createElement('div'),
        'view-clubs': document.getElementById('view-clubs') || document.createElement('div'),
        'view-mentorship': document.getElementById('view-mentorship') || document.createElement('div'),
        'view-alumni': document.getElementById('view-alumni') || document.createElement('div'),
        'view-settings': document.getElementById('view-settings') || document.createElement('div'),
        'view-opportunities': document.getElementById('view-opportunities') || document.createElement('div'),
        'view-messages': document.getElementById('view-messages') || document.createElement('div'),
        'view-profile': document.getElementById('view-profile') || document.createElement('div'),
        'view-assistant': document.getElementById('view-assistant') || document.createElement('div')
    };

    // === Global UI Tools ===
    window.showToast = function(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if(!container) return;
        const toast = document.createElement('div');
        const color = type === 'success' ? 'bg-green-500' : (type === 'error' ? 'bg-red-500' : 'bg-brand-500');
        const iconName = type === 'success' ? 'check-circle' : (type === 'error' ? 'alert-circle' : 'info');
        toast.className = `px-4 py-3 rounded-lg text-white text-sm shadow-xl flex items-center gap-3 transform translate-y-full opacity-0 transition-all duration-300 ${color}`;
        toast.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4"></i> <span>${message}</span>`;
        container.appendChild(toast);
        if(window.lucide) window.lucide.createIcons({root: toast});
        
        requestAnimationFrame(() => toast.classList.remove('translate-y-full', 'opacity-0'));
        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-full');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    const globalLoader = document.getElementById('global-loader');
    
    // === Navigation Logic ===
    const navBtns = document.querySelectorAll('.nav-btn');

    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = btn.getAttribute('data-target');
            if (!targetId || btn.id === 'btn-logout') return;

            // update active button state
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (globalLoader) {
                globalLoader.classList.remove('opacity-0', 'pointer-events-none');
            }

            Object.keys(views).forEach(v => {
                if(views[v]) {
                    views[v].classList.remove('section-active');
                    setTimeout(() => views[v].style.display = 'none', 200);
                }
            });

            // Simulate network load
            setTimeout(() => {
                if (globalLoader) {
                    globalLoader.classList.add('opacity-0', 'pointer-events-none');
                }
                if(views[targetId]) {
                    views[targetId].style.display = 'block';
                    setTimeout(() => views[targetId].classList.add('section-active'), 50);
                    if(window.lucide) window.lucide.createIcons();
                }
            }, 600);
        });
    });

    // === Authentication & Global Logout Logic ===
    const handleLogout = () => {
        if(globalLoader) globalLoader.classList.remove('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            if(globalLoader) globalLoader.classList.add('opacity-0', 'pointer-events-none');
            layoutView.style.display = 'none';
            authView.style.display = 'flex';
            window.showToast('Successfully logged out', 'success');
            // reset views to dashboard silently
            navBtns[0].click();
        }, 800);
    };
    
    const btnLogout = document.getElementById('btn-logout');
    if(btnLogout) btnLogout.addEventListener('click', handleLogout);
    
    document.addEventListener('click', (e) => {
        if(e.target.closest('.global-logout-btn')) {
            handleLogout();
        }
    });

    // === Feed View Logic ===
    const feedPostBtns = document.getElementById('btn-create-post');
    const feedPostInput = document.getElementById('feed-post-input');
    const feedPostsContainer = document.getElementById('feed-posts-container');
    
    if(feedPostBtns && feedPostInput) {
        feedPostBtns.addEventListener('click', () => {
            const content = feedPostInput.value.trim();
            if(!content) return;
            
            const newPost = document.createElement('div');
            newPost.className = 'glass-panel p-5 rounded-xl border border-slate-200 dark:border-[#1e333b]';
            newPost.style.animation = 'slideUp 0.3s ease-out forwards';
            newPost.innerHTML = `
                <div class="flex justify-between items-start mb-4">
                    <div class="flex gap-3">
                        <img src="https://i.pravatar.cc/150?img=11" class="w-10 h-10 rounded-full" alt="You" />
                        <div>
                            <h4 class="text-sm font-bold dark:text-white" style="color:var(--text-main); margin:0;">You</h4>
                            <p class="text-[10px] text-slate-500 mt-0.5" style="margin:0;">Just now</p>
                        </div>
                    </div>
                    <button class="text-slate-400 hover:text-slate-600 dark:hover:text-white bg-transparent border-none cursor-pointer"><i data-lucide="more-horizontal" class="w-5 h-5"></i></button>
                </div>
                <div class="mb-4">
                    <p class="text-sm text-slate-800 dark:text-slate-300" style="margin:0;">${content.replace(/\n/g, '<br>')}</p>
                </div>
                <div class="flex items-center gap-4 pt-3 border-t border-slate-100 dark:border-[#1e333b]/50">
                    <button class="btn-like flex items-center gap-2 text-sm text-slate-500 hover:text-brand-500 dark:hover:text-[#00e3ff] transition-colors border-none bg-transparent cursor-pointer">
                        <i data-lucide="thumbs-up" class="w-4 h-4"></i> <span class="like-count">0</span>
                    </button>
                    <button class="btn-comment flex items-center gap-2 text-sm text-slate-500 hover:text-brand-500 dark:hover:text-[#00e3ff] transition-colors border-none bg-transparent cursor-pointer">
                        <i data-lucide="message-square" class="w-4 h-4"></i> <span>0</span>
                    </button>
                    <button class="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-500 dark:hover:text-[#00e3ff] transition-colors border-none bg-transparent cursor-pointer">
                        <i data-lucide="share-2" class="w-4 h-4"></i> <span>Share</span>
                    </button>
                </div>
                <div class="comments-section hidden mt-4 pt-4 border-t border-slate-100 dark:border-[#1e333b]/50">
                    <div class="flex gap-3 mb-4">
                        <img src="https://i.pravatar.cc/150?img=11" class="w-8 h-8 rounded-full" alt="You" />
                        <div class="flex-1 bg-slate-50 dark:bg-[#0f191f] rounded-lg p-2 px-3 border border-slate-200 dark:border-[#1e333b]">
                            <input type="text" placeholder="Write a comment..." class="w-full bg-transparent border-none text-sm outline-none dark:text-white" />
                        </div>
                    </div>
                </div>
            `;
            feedPostsContainer.prepend(newPost);
            feedPostInput.value = '';
            window.showToast('Post created and shared with network!', 'success');
            if(window.lucide) window.lucide.createIcons({root: newPost});
        });
    }

    // Delegate feed interactions
    document.addEventListener('click', (e) => {
        const btnLike = e.target.closest('.btn-like');
        if (btnLike) {
            btnLike.classList.toggle('text-brand-500');
            btnLike.classList.toggle('dark:text-[#00e3ff]');
            const span = btnLike.querySelector('.like-count') || btnLike.querySelector('span');
            let count = parseInt(span.innerText) || 0;
            if(btnLike.classList.contains('text-brand-500')) {
                 span.innerText = count + 1;
            } else {
                 span.innerText = Math.max(0, count - 1);
            }
        }
        
        const btnComment = e.target.closest('.btn-comment');
        if (btnComment) {
            const container = btnComment.closest('.glass-panel');
            if(container) {
                const commentSec = container.querySelector('.comments-section');
                if(commentSec) {
                    commentSec.classList.toggle('hidden');
                }
            }
        }

        const btnClubJoin = e.target.closest('.btn-club-join');
        if (btnClubJoin) {
            const isJoined = btnClubJoin.innerText.trim() === 'Joined';
            if (isJoined) {
                btnClubJoin.innerText = 'Join Club';
                btnClubJoin.className = 'btn-club-join px-3 py-1.5 text-[10px] font-semibold bg-brand-600 hover:bg-brand-700 text-white rounded-md transition-colors border-none cursor-pointer';
                window.showToast('Left club.', 'info');
            } else {
                btnClubJoin.innerText = 'Joined';
                btnClubJoin.className = 'btn-club-join px-3 py-1.5 text-[10px] font-semibold bg-slate-100 dark:bg-[#0f191f] text-brand-600 dark:text-[#00e3ff] rounded-md transition-colors border border-slate-200 dark:border-[#1e333b] cursor-pointer';
                window.showToast('Successfully joined the club!', 'success');
            }
        }

        const btnMentorConnect = e.target.closest('.btn-mentor-connect');
        if (btnMentorConnect) {
            btnMentorConnect.innerHTML = '<i data-lucide="clock" class="w-4 h-4"></i> Pending Request';
            btnMentorConnect.className = 'btn-mentor-connect w-full py-2 text-xs font-semibold bg-slate-100 text-slate-500 dark:bg-[#0f191f] dark:text-slate-400 rounded-lg transition-colors border-none cursor-default flex justify-center items-center gap-2';
            window.showToast('Connection request sent!', 'success');
            if(window.lucide) window.lucide.createIcons({root: btnMentorConnect.parentElement});
        }

        const btnAccept = e.target.closest('.action-accept');
        const btnDecline = e.target.closest('.action-decline');
        if (btnAccept || btnDecline) {
            const container = (btnAccept || btnDecline).closest('.mt-4');
            if(container) {
                container.innerHTML = `<p class="text-xs text-brand-500 dark:text-[#00e3ff] font-medium text-center py-2 border rounded-md border-brand-500/30 bg-brand-50/50 dark:bg-brand-900/10 dark:border-[#00e3ff]/30">Request ${btnAccept ? 'Accepted' : 'Declined'}</p>`;
                window.showToast(`Request implicitly ${btnAccept ? 'Accepted' : 'Declined'}.`, 'success');
            }
        }
    });

    // === Resume Analyzer Logic ===
    const resumeInput = document.getElementById('resume-file-input');
    const resumeDropzone = document.getElementById('resume-dropzone');
    const stateUpload = document.getElementById('resume-upload-state');
    const stateProcessing = document.getElementById('resume-processing-state');
    const stateResults = document.getElementById('resume-results-state');
    const progressBar = document.getElementById('resume-progress-bar');
    const processingText = document.getElementById('processing-text');
    const btnReviewAnother = document.getElementById('btn-review-another');

    if(resumeInput && stateUpload) {
        const handleFileUpload = (file) => {
            if(!file) return;
            
            // Preliminary Validation
            const fileName = file.name.toLowerCase();
            const isValidExtension = fileName.endsWith('.pdf') || fileName.endsWith('.doc') || fileName.endsWith('.docx');
            const hasResumeKeywords = fileName.includes('resume') || fileName.includes('cv') || fileName.includes('profile');
            
            if (!isValidExtension && !hasResumeKeywords) {
                // Reject obvious non-resumes (like images, random files) to make the simulation realistic
                if(window.showToast) window.showToast('File does not appear to be a resume. Please upload a proper document (.pdf, .docx).', 'error');
                if(resumeInput) resumeInput.value = ''; // reset
                return;
            }

            // Hide upload, show processing
            stateUpload.classList.add('hidden');
            stateUpload.classList.remove('block');
            stateProcessing.classList.remove('hidden');
            stateProcessing.classList.add('flex');
            
            progressBar.style.width = '0%';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if(progress >= 100) progress = 100;
                progressBar.style.width = `${progress}%`;
                
                if(progress > 20 && progress < 50) {
                    processingText.innerText = "Scanning for keywords and impact metrics...";
                } else if (progress >= 50 && progress < 80) {
                    processingText.innerText = "Evaluating formatting and structural integrity...";
                } else if (progress >= 80) {
                    processingText.innerText = "Finalizing ATS compatibility score...";
                }
                
                if(progress === 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        stateProcessing.classList.add('hidden');
                        stateProcessing.classList.remove('flex');
                        stateResults.classList.remove('hidden');
                        stateResults.classList.add('block');
                        if(window.showToast) window.showToast('Resume analysis complete!', 'success');
                    }, 800);
                }
            }, 400);
        };

        resumeInput.addEventListener('change', (e) => {
            if(e.target.files && e.target.files[0]) handleFileUpload(e.target.files[0]);
        });

        if(resumeDropzone) {
            resumeDropzone.addEventListener('dragover', (e) => {
                e.preventDefault();
                resumeDropzone.classList.add('bg-[#eff6ff]', 'dark:bg-blue-900/20');
            });

            resumeDropzone.addEventListener('dragleave', (e) => {
                e.preventDefault();
                resumeDropzone.classList.remove('bg-[#eff6ff]', 'dark:bg-blue-900/20');
            });

            resumeDropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                resumeDropzone.classList.remove('bg-[#eff6ff]', 'dark:bg-blue-900/20');
                if(e.dataTransfer.files && e.dataTransfer.files[0]) handleFileUpload(e.dataTransfer.files[0]);
            });
        }
    }

    if(btnReviewAnother) {
        btnReviewAnother.addEventListener('click', () => {
            stateResults.classList.add('hidden');
            stateResults.classList.remove('block');
            stateUpload.classList.remove('hidden');
            stateUpload.classList.add('block');
            if(resumeInput) resumeInput.value = '';
            if(processingText) processingText.innerText = "Extracting keywords, validating formatting, and passing through simulated ATS.";
        });
    }
    
    // === AI Assistant Interactivity ===
    const aiPromptCards = document.querySelectorAll('.ai-prompt-card');
    const aiChatInput = document.getElementById('ai-chat-input');
    const aiChatSubmit = document.getElementById('ai-chat-submit');
    const aiChatHistory = document.getElementById('ai-chat-history');
    const aiInputSection = document.getElementById('ai-input-section');

    const promptsMap = {
        'explain': "Paste your code here and I will explain it...",
        'algo': "Describe your problem or algorithm...",
        'ideas': "Tell me your interests and I will suggest ideas...",
        'debug': "Paste your code and error message..."
    };

    if (aiPromptCards && aiChatInput && aiInputSection) {
        aiPromptCards.forEach(card => {
            card.addEventListener('click', () => {
                const promptType = card.getAttribute('data-prompt');
                if (promptsMap[promptType]) {
                    aiChatInput.value = promptsMap[promptType];
                    aiChatInput.focus();
                    aiInputSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Simple animation to draw attention
                    card.style.transform = 'scale(0.96)';
                    setTimeout(() => card.style.transform = '', 150);
                }
            });
        });
    }

    if (aiChatSubmit && aiChatInput && aiChatHistory) {
        aiChatSubmit.addEventListener('click', handleAiSubmit);
        aiChatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAiSubmit();
            }
        });

        function handleAiSubmit() {
            const userInput = aiChatInput.value.trim();
            if(!userInput) return;

            aiChatInput.value = '';

            // Show User Message Bubble
            const userBubble = document.createElement('div');
            userBubble.className = "flex gap-4 flex-row-reverse mb-6";
            userBubble.innerHTML = `
                <div class="bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] text-white rounded-2xl rounded-tr-sm p-4 max-w-[85%] shadow-md">
                    <p class="m-0 text-[15px] leading-relaxed font-medium">${escapeHTML(userInput)}</p>
                </div>
            `;
            aiChatHistory.appendChild(userBubble);
            aiChatHistory.scrollTop = aiChatHistory.scrollHeight;

            // Show Loading Bubble
            const loadingBubble = document.createElement('div');
            loadingBubble.className = "flex gap-4 mb-6";
            loadingBubble.id = "ai-loading-bubble";
            loadingBubble.innerHTML = `
                <div class="bg-transparent rounded-2xl border-none">
                    <div class="flex items-center gap-2 mb-2 text-[#a855f7] dark:text-[#c084fc] font-bold text-sm tracking-wide">
                        <i data-lucide="sparkles" class="w-4 h-4 animate-pulse"></i> AI Assistant
                    </div>
                    <div class="flex items-center gap-2 bg-slate-50 dark:bg-[#1e333b]/40 rounded-2xl p-4 w-fit border border-slate-100 dark:border-[#1e333b]">
                        <div class="w-2 h-2 rounded-full bg-[#a855f7] animate-bounce" style="animation-delay: 0s"></div>
                        <div class="w-2 h-2 rounded-full bg-[#a855f7] animate-bounce" style="animation-delay: 0.2s"></div>
                        <div class="w-2 h-2 rounded-full bg-[#a855f7] animate-bounce" style="animation-delay: 0.4s"></div>
                        <span class="text-xs font-semibold text-slate-500 ml-2">Analyzing your request...</span>
                    </div>
                </div>
            `;
            aiChatHistory.appendChild(loadingBubble);
            lucide.createIcons();
            aiChatHistory.scrollTop = aiChatHistory.scrollHeight;

            // Simulate AI Delay
            setTimeout(() => {
                loadingBubble.remove();

                const aiBubble = document.createElement('div');
                aiBubble.className = "flex gap-4 mb-6";
                aiBubble.innerHTML = `
                    <div class="bg-transparent rounded-2xl border-none w-full">
                        <div class="flex items-center gap-2 mb-2 text-[#a855f7] dark:text-[#c084fc] font-bold text-sm tracking-wide">
                            <i data-lucide="sparkles" class="w-4 h-4"></i> AI Assistant
                        </div>
                        <div class="bg-slate-50 dark:bg-[#1e333b]/40 rounded-2xl p-5 border border-slate-100 dark:border-[#1e333b] shadow-sm text-slate-700 dark:text-slate-300">
                            <p class="m-0 text-[15px] leading-relaxed font-medium">I understand you are asking about:<br/><br/><span class="italic font-semibold text-[#8b5cf6]">"${escapeHTML(userInput.substring(0, 100))}${userInput.length > 100 ? '...' : ''}"</span><br/><br/>(This is a simulated AI response. In a production environment, this request would be sent to an LLM endpoint, and the streamed markdown response would be rendered here.)</p>
                        </div>
                    </div>
                `;
                aiChatHistory.appendChild(aiBubble);
                lucide.createIcons();
                aiChatHistory.scrollTop = aiChatHistory.scrollHeight;
            }, 1800);
        }

        function escapeHTML(str) {
            return str.replace(/[&<>'"]/g, 
                tag => ({
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    "'": '&#39;',
                    '"': '&quot;'
                }[tag])
            );
        }
    }

    // === Alumni Connect Interactivity ===
    
    // 1. Connection Buttons Toggle
    const connectBtns = document.querySelectorAll('.btn-alumni-connect');
    if (connectBtns) {
        connectBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.innerText.trim();
                if (text === 'Connect') {
                    // Change to Pending
                    btn.innerHTML = '<i data-lucide="clock" class="w-3.5 h-3.5"></i> Pending';
                    btn.className = 'btn-alumni-connect py-2.5 rounded-lg font-bold text-[13px] text-slate-400 bg-slate-100 dark:bg-[#1e333b] border-none cursor-pointer flex items-center justify-center gap-1.5 transition-all duration-300';
                    if (window.showToast) window.showToast('Connection request sent', 'success');
                    lucide.createIcons();
                } else if (text === 'Pending') {
                    // Change to Connected
                    btn.innerHTML = '<i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Connected';
                    btn.className = 'btn-alumni-connect py-2.5 rounded-lg font-bold text-[13px] text-brand-600 bg-brand-50 hover:bg-brand-100 dark:bg-brand-900/20 dark:text-[#00e3ff] shadow-sm border-none cursor-pointer flex items-center justify-center gap-1.5 transition-all duration-300';
                    if (window.showToast) window.showToast('You are now connected', 'success');
                    lucide.createIcons();
                }
            });
        });
    }

    // 2. Modals Control
    const msgModal = document.getElementById('alumni-message-modal');
    const scheduleModal = document.getElementById('alumni-schedule-modal');
    const profileModal = document.getElementById('alumni-profile-modal');
    
    // Close Modals logic (Delegated)
    document.addEventListener('click', (e) => {
        const closeBtn = e.target.closest('.modal-close');
        if (closeBtn) {
            const modal = closeBtn.closest('.fixed');
            if(modal) {
                modal.style.opacity = '0';
                modal.style.pointerEvents = 'none';
            }
        }
        
        // Allow clicking the backdrop to close it too!
        if (e.target.classList && e.target.classList.contains('fixed') && e.target.classList.contains('inset-0')) {
            e.target.style.opacity = '0';
            e.target.style.pointerEvents = 'none';
        }
    });

    // Message Modal
    const btnMsg = document.querySelector('.btn-featured-message');
    if(btnMsg && msgModal) {
        btnMsg.addEventListener('click', () => {
            msgModal.classList.remove('opacity-0', 'pointer-events-none');
            msgModal.classList.add('opacity-100', 'pointer-events-auto');
        });
    }

    const msgInput = document.getElementById('msg-modal-input');
    const msgSend = document.getElementById('msg-modal-send');
    const msgChat = document.getElementById('msg-modal-chat');
    
    if(msgSend && msgInput && msgChat) {
        msgSend.addEventListener('click', () => {
            const val = msgInput.value.trim();
            if(!val) return;
            msgInput.value = '';
            
            const div = document.createElement('div');
            div.className = 'flex gap-3 max-w-[85%] self-end flex-row-reverse';
            div.innerHTML = `<div class="bg-brand-600 text-white rounded-2xl rounded-tr-sm p-3 text-sm shadow-sm">${escapeHTML(val)}</div>`;
            msgChat.appendChild(div);
            msgChat.scrollTop = msgChat.scrollHeight;
            
            if (window.showToast) window.showToast('Message sent', 'success');
        });
        msgInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') msgSend.click();
        });
    }

    // === Alumni Tracking State ===
    let activeAlumniSessions = [];
    let currentSchedulingAlumni = null;

    // Schedule Modal
    const btnSchedule = document.querySelector('.btn-featured-schedule');
    const btnConfirmSchedule = document.getElementById('btn-confirm-schedule');
    const scheduleDateInput = document.getElementById('schedule-modal-date');
    const scheduleTopicInput = document.getElementById('schedule-modal-topic');
    
    if(btnSchedule && scheduleModal) {
        btnSchedule.addEventListener('click', () => {
            try {
                currentSchedulingAlumni = JSON.parse(btnSchedule.getAttribute('data-alumni'));
            } catch(e) {}
            scheduleModal.classList.remove('opacity-0', 'pointer-events-none');
            scheduleModal.classList.add('opacity-100', 'pointer-events-auto');
        });
    }
    
    if(btnConfirmSchedule && scheduleModal) {
        btnConfirmSchedule.addEventListener('click', () => {
            if (!scheduleDateInput || !scheduleDateInput.value) {
                if (window.showToast) window.showToast('Please select a date and time', 'error');
                return;
            }

            const newSession = {
                id: 'sess_' + Date.now(),
                alumni: currentSchedulingAlumni || { name: 'Alumni', role: 'Mentor', company: 'Partner', img: 'https://i.pravatar.cc/150?img=33' },
                datetime: new Date(scheduleDateInput.value),
                topic: scheduleTopicInput ? (scheduleTopicInput.value || "Career Chat") : "Career Chat",
                status: "Scheduled"
            };

            activeAlumniSessions.push(newSession);
            renderSessions();

            scheduleModal.classList.remove('opacity-100', 'pointer-events-auto');
            scheduleModal.classList.add('opacity-0', 'pointer-events-none');
            scheduleDateInput.value = "";
            if (scheduleTopicInput) scheduleTopicInput.value = "";
            
            if (window.showToast) window.showToast('Session scheduled successfully', 'success');
        });
    }

    function renderSessions() {
        const emptyState = document.getElementById('my-schedule-empty');
        const grid = document.getElementById('my-schedule-grid');
        if (!emptyState || !grid) return;

        if (activeAlumniSessions.length === 0) {
            emptyState.classList.remove('hidden');
            grid.classList.add('hidden');
            grid.innerHTML = '';
            return;
        }

        emptyState.classList.add('hidden');
        grid.classList.remove('hidden');
        
        grid.innerHTML = '';

        // Sort by closest date
        const sorted = [...activeAlumniSessions].sort((a,b) => a.datetime - b.datetime);

        sorted.forEach(session => {
            const dateStr = session.datetime.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
            const timeStr = session.datetime.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

            const div = document.createElement('div');
            div.className = "glass-panel p-5 rounded-[20px] bg-white dark:bg-[#16262d] border border-slate-100 dark:border-[#1e333b] hover:border-brand-500/50 shadow-sm transition-all group flex flex-col justify-between";
            div.innerHTML = `
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <div class="flex items-center gap-3">
                            <img src="${session.alumni.img}" class="w-10 h-10 rounded-full border-2 border-slate-50 dark:border-[#0f191f] shadow-sm" alt="Alumni" />
                            <div>
                                <h4 class="text-sm font-bold text-slate-800 dark:text-white m-0">${session.alumni.name}</h4>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400 m-0 line-clamp-1">${session.alumni.role} @ ${session.alumni.company}</p>
                            </div>
                        </div>
                        <span class="text-[10px] font-bold px-2 py-1 bg-[#eff6ff] text-brand-600 dark:bg-[#0f191f] dark:text-[#00e3ff] rounded-md border border-brand-200 dark:border-[#1e333b]">Scheduled</span>
                    </div>
                    
                    <div class="bg-slate-50 dark:bg-[#0f191f] p-3 rounded-xl border border-slate-100 dark:border-[#1e333b] mb-4">
                        <p class="text-xs font-semibold text-slate-800 dark:text-white m-0 mb-1 flex items-center gap-1.5"><i data-lucide="calendar-heart" class="w-3.5 h-3.5 text-brand-500"></i> ${dateStr} at ${timeStr}</p>
                        <p class="text-[11px] text-slate-500 m-0">Topic: ${session.topic}</p>
                    </div>
                </div>
                
                <div class="flex gap-2">
                    <button class="btn-cancel-session flex-1 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/10 dark:hover:bg-red-900/30 rounded-lg transition-colors border-none cursor-pointer" data-id="${session.id}">Cancel</button>
                    <button class="flex-1 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 dark:text-white dark:bg-[#1e333b] dark:hover:bg-slate-700 rounded-lg transition-colors border-none cursor-pointer">Reschedule</button>
                </div>
            `;
            grid.appendChild(div);
        });

        // Attach cancel handlers
        grid.querySelectorAll('.btn-cancel-session').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                activeAlumniSessions = activeAlumniSessions.filter(s => s.id !== id);
                renderSessions();
                if(window.showToast) window.showToast('Session cancelled', 'success');
            });
        });

        if (window.lucide) window.lucide.createIcons();
    }

    // Profile Modal
    const profileBtns = document.querySelectorAll('.btn-alumni-profile');
    if (profileBtns && profileModal) {
        profileBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                try {
                    const data = JSON.parse(btn.getAttribute('data-alumni'));
                    document.getElementById('profile-modal-name').innerText = data.name || "Unknown";
                    document.getElementById('profile-modal-role').innerText = `${data.role || "Alumni"} @ ${data.company || ""}`;
                    
                    const initials = data.name ? data.name.split(' ').map(n => n[0]).join('').substring(0,2) : "AL";
                    document.getElementById('profile-modal-initials').innerText = initials;
                    
                    const skillsContainer = document.getElementById('profile-modal-skills');
                    skillsContainer.innerHTML = '';
                    if (data.skills && data.skills.length) {
                        data.skills.forEach(skill => {
                            const s = document.createElement('span');
                            s.className = "px-3 py-1 rounded-full bg-[#eff6ff] text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 font-medium text-[12px]";
                            s.innerText = skill;
                            skillsContainer.appendChild(s);
                        });
                    }
                    
                    profileModal.classList.remove('opacity-0', 'pointer-events-none');
                    profileModal.classList.add('opacity-100', 'pointer-events-auto');
                } catch(e) {
                    console.error("Error parsing alumni data", e);
                }
            });
        });
    }

    // === Clubs Interactivity ===
    const clubDetailModal = document.getElementById('club-detail-modal');
    const btnClubTriggers = document.querySelectorAll('.btn-club-trigger');
    const clubModalActionBtn = document.getElementById('club-modal-action-btn');
    let currentActiveClubCard = null;

    if (btnClubTriggers && clubDetailModal) {
        btnClubTriggers.forEach(card => {
            // Target specific sub-buttons or the card itself.
            card.addEventListener('click', (e) => {
                // If they clicked the Join Club button directly without viewing details
                if (e.target.classList.contains('btn-club-join')) {
                    joinClub(card);
                    e.stopPropagation();
                    return;
                }

                // Otherwise, open the modal with populated details
                currentActiveClubCard = card;
                try {
                    const data = JSON.parse(card.getAttribute('data-club'));
                    document.getElementById('club-modal-name').innerText = data.name || "Club";
                    document.getElementById('club-modal-domain').innerText = data.domain || "Category";
                    document.getElementById('club-modal-desc').innerText = data.desc || "";
                    document.getElementById('club-modal-head').innerText = data.head || "";
                    document.getElementById('club-modal-contact').innerText = data.contact || "";
                    document.getElementById('club-modal-members').innerText = data.members || "0";
                    
                    const eventsContainer = document.getElementById('club-modal-events');
                    eventsContainer.innerHTML = '';
                    if (data.events && data.events.length) {
                        data.events.forEach(ev => {
                            const li = document.createElement('li');
                            li.innerText = ev;
                            eventsContainer.appendChild(li);
                        });
                    }

                    // Setup action button based on current status
                    if (data.status === 'joined') {
                        clubModalActionBtn.innerText = "Joined";
                        clubModalActionBtn.className = "flex-1 py-3 text-sm font-semibold bg-brand-100 text-brand-600 dark:bg-brand-900/20 dark:text-[#00e3ff] rounded-xl transition-colors border-none cursor-default shadow-sm pointer-events-none opacity-80";
                    } else {
                        clubModalActionBtn.innerText = "Join Club";
                        clubModalActionBtn.className = "flex-1 py-3 text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-colors border-none cursor-pointer shadow-sm";
                    }
                    
                    clubDetailModal.classList.remove('opacity-0', 'pointer-events-none');
                    clubDetailModal.classList.add('opacity-100', 'pointer-events-auto');
                } catch(err) {
                    console.error("Error parsing club JSON:", err);
                }
            });
        });
    }

    if (clubModalActionBtn) {
        clubModalActionBtn.addEventListener('click', () => {
            if (currentActiveClubCard) {
                joinClub(currentActiveClubCard);
                // Close modal
                clubDetailModal.classList.remove('opacity-100', 'pointer-events-auto');
                clubDetailModal.classList.add('opacity-0', 'pointer-events-none');
            }
        });
    }

    function joinClub(cardElement) {
        try {
            const data = JSON.parse(cardElement.getAttribute('data-club'));
            if (data.status === 'joined') return;
            
            // Mark as joined in payload
            data.status = 'joined';
            cardElement.setAttribute('data-club', JSON.stringify(data));
            
            // Update Card UI
            // 1. Swap button to Joined text or replace layout
            const joinBtn = cardElement.querySelector('.btn-club-join');
            if (joinBtn) {
                const parent = joinBtn.parentElement;
                joinBtn.remove();
                
                if (parent.classList.contains('club-btn-stack')) {
                    const viewBtn = parent.querySelector('.btn-club-view');
                    if (viewBtn) {
                        viewBtn.className = "text-xs hover:text-brand-500 dark:hover:text-[#00e3ff] transition-colors border-none bg-transparent cursor-pointer font-medium p-0 btn-club-view";
                    }
                } else {
                    const newBtnText = document.createElement('button');
                    newBtnText.className = "text-xs hover:text-brand-500 dark:hover:text-[#00e3ff] transition-colors border-none bg-transparent cursor-pointer font-medium p-0 btn-club-view";
                    newBtnText.innerText = "View Details";
                    parent.appendChild(newBtnText);
                }
                
                // Also add the 'Joined' badge to the top wrapper
                const topWrapper = cardElement.querySelector('.flex.justify-between.items-start');
                if (topWrapper) {
                    const badge = document.createElement('span');
                    badge.className = "text-[10px] font-bold px-2 py-1 bg-slate-100 text-brand-600 dark:bg-[#0f191f] dark:text-[#00e3ff] rounded-md border border-slate-200 dark:border-[#1e333b] ml-auto";
                    badge.innerText = "Joined";
                    topWrapper.appendChild(badge);
                }
            }
            
            if(window.showToast) window.showToast("Successfully joined the club", "success");
        } catch(e) {}
    }

    // === Profile State Manager ===
    let defaultProfileState = {
        basicInfo: {
            name: "John Smith",
            title: "Computer Science • Senior",
            bio: "Passionate about AI/ML and full-stack development. Always excited to learn new technologies and collaborate on innovative projects.",
            location: "Boston, MA",
            website: "johnsmith.dev"
        },
        skills: ["Machine Learning", "React", "Python", "Node.js", "TensorFlow", "AWS", "Docker", "MongoDB"],
        achievements: [
            { id: "a1", icon: "trophy", iconColor: "text-[#d97706] dark:text-amber-500", bg: "bg-[#fef3c7] dark:bg-amber-900/30", title: "Top Contributor", desc: "50+ helpful posts" },
            { id: "a2", icon: "graduation-cap", iconColor: "text-slate-600 dark:text-slate-300", bg: "bg-[#e2e8f0] dark:bg-slate-800", title: "Research Star", desc: "Published 3 papers" }
        ],
        projects: [
            { id: "p1", title: "AI Chatbot Platform", desc: "Built an intelligent chatbot using NLP and transformer models", stack: ["Python", "TensorFlow", "React"], likes: 45 },
            { id: "p2", title: "E-Commerce Platform", desc: "Full-stack e-commerce solution with payment integration", stack: ["React", "Node.js", "MongoDB"], likes: 32 },
            { id: "p3", title: "Research Paper Summarizer", desc: "ML model for automatic research paper summarization", stack: ["Python", "NLP", "Flask"], likes: 28 }
        ]
    };

    // Load from local storage
    const storedState = localStorage.getItem('CampusConnect_ProfileState');
    let profileState = storedState ? JSON.parse(storedState) : defaultProfileState;

    function saveProfileState() {
        localStorage.setItem('CampusConnect_ProfileState', JSON.stringify(profileState));
        renderWholeProfile();
    }

    function renderWholeProfile() {
        // Render Basic Info
        const nameDisp = document.getElementById('profile-name-display');
        const titleDisp = document.getElementById('profile-title-display');
        const bioDisp = document.getElementById('profile-bio-display');
        const locDisp = document.getElementById('profile-loc-display');
        const webDisp = document.getElementById('profile-web-display');

        if(nameDisp) nameDisp.innerText = profileState.basicInfo.name;
        if(titleDisp) titleDisp.innerText = profileState.basicInfo.title;
        if(bioDisp) bioDisp.innerText = profileState.basicInfo.bio;
        if(locDisp) locDisp.innerText = profileState.basicInfo.location;
        if(webDisp) webDisp.innerText = profileState.basicInfo.website;

        // Render Skills
        const skillsGrid = document.getElementById('profile-skills-grid');
        if(skillsGrid) {
            skillsGrid.innerHTML = '';
            profileState.skills.forEach((skill, idx) => {
                const s = document.createElement('span');
                s.className = "group relative px-3.5 py-1.5 rounded-full bg-[#eff6ff] text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 font-medium text-[13px] flex items-center pr-8";
                s.innerHTML = `
                    ${skill}
                    <button class="btn-delete-skill absolute right-1.5 opacity-0 group-hover:opacity-100 p-0.5 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-500 transition-all border-none bg-transparent cursor-pointer flex items-center justify-center" data-idx="${idx}">
                        <i data-lucide="x" class="w-3 h-3"></i>
                    </button>
                `;
                skillsGrid.appendChild(s);
            });
        }

        // Render Achievements
        const achvGrid = document.getElementById('profile-achievements-grid');
        if(achvGrid) {
            achvGrid.innerHTML = '';
            profileState.achievements.forEach(ach => {
                const div = document.createElement('div');
                div.className = "flex items-center gap-4";
                div.innerHTML = `
                    <div class="w-12 h-12 rounded-[16px] ${ach.bg} flex items-center justify-center shrink-0">
                        <i data-lucide="${ach.icon}" class="w-5 h-5 ${ach.iconColor}"></i>
                    </div>
                    <div>
                        <h4 class="font-bold text-slate-800 dark:text-white text-[15px] mb-0.5">${ach.title}</h4>
                        <p class="text-[13px] font-medium text-slate-500 dark:text-slate-400 m-0">${ach.desc}</p>
                    </div>
                `;
                achvGrid.appendChild(div);
            });
        }

        // Render Projects
        const projGrid = document.getElementById('profile-projects-grid');
        if(projGrid) {
            projGrid.innerHTML = '';
            profileState.projects.forEach(proj => {
                const stackHtml = proj.stack.map(s => `<span class="px-3.5 py-1 rounded-full bg-white dark:bg-[#16262d] text-slate-600 dark:text-slate-300 font-medium text-[12px] shadow-sm">${s.trim()}</span>`).join('');
                const div = document.createElement('div');
                div.className = "p-6 rounded-[20px] bg-[#f8fafc] dark:bg-[#0f191f] border border-slate-100 dark:border-[#1e333b] flex flex-col justify-between h-full group hover:border-brand-300 transition-colors";
                div.innerHTML = `
                    <div>
                        <h4 class="font-bold text-[17px] text-slate-800 dark:text-white mb-2">${proj.title}</h4>
                        <p class="text-[14px] font-medium text-slate-500 dark:text-slate-400 mb-5 line-clamp-2 leading-relaxed">${proj.desc}</p>
                        <div class="flex flex-wrap gap-2 mb-6">
                            ${stackHtml}
                        </div>
                    </div>
                    <div class="flex items-center justify-between mt-auto">
                        <span class="text-[14px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5"><i data-lucide="heart" class="w-3.5 h-3.5"></i> ${proj.likes}</span>
                        <button class="text-[#3b82f6] font-bold bg-transparent border-none p-0 cursor-pointer flex items-center hover:text-blue-700 transition-colors text-[14px]">View &rarr;</button>
                    </div>
                `;
                projGrid.appendChild(div);
            });
        }

        if(window.lucide) window.lucide.createIcons();
    }

    // Call early to render stored / default state
    renderWholeProfile();

    // Event Bindings
    
    // Skills Adding/Deleting
    const btnAddSkill = document.getElementById('btn-add-skill');
    const inputAddSkill = document.getElementById('add-skill-input');
    if (btnAddSkill && inputAddSkill) {
        const addFn = () => {
            const val = inputAddSkill.value.trim();
            if(!val) return;
            if(!profileState.skills.includes(val)) {
                profileState.skills.push(val);
                saveProfileState();
                inputAddSkill.value = '';
                if(window.showToast) window.showToast('Skill added', 'success');
            } else {
                if(window.showToast) window.showToast('Skill already exists', 'error');
            }
        };
        btnAddSkill.addEventListener('click', addFn);
        inputAddSkill.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') addFn();
        });
    }

    // Delegate dynamic skill deletions
    document.addEventListener('click', (e) => {
        const delSkillBtn = e.target.closest('.btn-delete-skill');
        if(delSkillBtn) {
            const idx = delSkillBtn.getAttribute('data-idx');
            profileState.skills.splice(idx, 1);
            saveProfileState();
            if(window.showToast) window.showToast('Skill removed', 'success');
        }
    });

    // Edit Profile Modal
    const editProfileModal = document.getElementById('edit-profile-modal');
    const btnSaveProfile = document.getElementById('btn-save-profile');

    document.addEventListener('click', (e) => {
        const editBtn = e.target.closest('.btn-profile-edit');
        if (editBtn) {
            e.preventDefault();
            try {
                if (editProfileModal) {
                    // Populate form
                    document.getElementById('edit-profile-name').value = profileState.basicInfo.name || "";
                    document.getElementById('edit-profile-title').value = profileState.basicInfo.title || "";
                    document.getElementById('edit-profile-bio').value = profileState.basicInfo.bio || "";
                    document.getElementById('edit-profile-location').value = profileState.basicInfo.location || "";
                    document.getElementById('edit-profile-website').value = profileState.basicInfo.website || "";

                    editProfileModal.style.opacity = '1';
                    editProfileModal.style.pointerEvents = 'auto';
                    editProfileModal.style.zIndex = '9999';
                }
            } catch (err) {
                if(window.showToast) window.showToast('Error opening modal: ' + err.message, 'error');
            }
        }
    });

    if(btnSaveProfile) {
        btnSaveProfile.addEventListener('click', () => {
            profileState.basicInfo.name = document.getElementById('edit-profile-name').value;
            profileState.basicInfo.title = document.getElementById('edit-profile-title').value;
            profileState.basicInfo.bio = document.getElementById('edit-profile-bio').value;
            profileState.basicInfo.location = document.getElementById('edit-profile-location').value;
            profileState.basicInfo.website = document.getElementById('edit-profile-website').value;

            saveProfileState();

            editProfileModal.style.opacity = '0';
            editProfileModal.style.pointerEvents = 'none';

            if(window.showToast) window.showToast('Profile updated correctly', 'success');
        });
    }

    // Add Project Modal
    const addProjModal = document.getElementById('add-project-modal');
    const btnSaveProject = document.getElementById('btn-save-project');

    document.addEventListener('click', (e) => {
        const addBtn = e.target.closest('.btn-profile-add-project');
        if (addBtn) {
            e.preventDefault();
            try {
                if (addProjModal) {
                    document.getElementById('add-proj-title').value = '';
                    document.getElementById('add-proj-desc').value = '';
                    document.getElementById('add-proj-stack').value = '';

                    addProjModal.style.opacity = '1';
                    addProjModal.style.pointerEvents = 'auto';
                    addProjModal.style.zIndex = '9999';
                }
            } catch(err) {
                if(window.showToast) window.showToast('Error opening project modal: ' + err.message, 'error');
            }
        }
    });

    if(btnSaveProject) {
        btnSaveProject.addEventListener('click', () => {
            const t = document.getElementById('add-proj-title').value.trim();
            const d = document.getElementById('add-proj-desc').value.trim();
            const s = document.getElementById('add-proj-stack').value.trim();

            if(!t || !d) {
                if(window.showToast) window.showToast('Please provide a title and description', 'error');
                return;
            }

            const stackArray = s.split(',').map(x => x.trim()).filter(Boolean);

            profileState.projects.unshift({
                id: 'p_' + Date.now(),
                title: t,
                desc: d,
                stack: stackArray.length ? stackArray : ["General"],
                likes: 0
            });

            saveProfileState();

            addProjModal.style.opacity = '0';
            addProjModal.style.pointerEvents = 'none';

            if(window.showToast) window.showToast('Project added to portfolio', 'success');
        });
    }

});
