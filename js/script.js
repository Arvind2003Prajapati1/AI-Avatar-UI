/* GENAI AI AVATAR VIDEO GENERATOR - INTERACTIVE SCRIPT */

// Ensure the global loader never blocks rendering (reliably handles timing).
(function initPageLoader() {
    const pageLoader = document.getElementById('page-loader');
    if (!pageLoader) return;

    const hide = () => {
        // Use Tailwind's `hidden` if available, and also fade via our CSS.
        pageLoader.classList.add('hidden');
    };

    if (document.readyState === 'complete') {
        hide();
        return;
    }

    window.addEventListener('load', () => {
        // Short delay gives a smoother transition.
        setTimeout(hide, 200);
    }, { once: true });
})();

document.addEventListener('DOMContentLoaded', function () {

    // GLOBAL LOADER
    // (Handled by initPageLoader above.)

    // SCROLL PROGRESS BAR
    const progressBar = document.getElementById('scroll-progress-bar');
    const updateScrollProgress = () => {
        if (!progressBar) return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';
    };
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();

    // NAVIGATION LOGIC
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // SCROLL EFFECT
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'glass');
        } else {
            navbar.classList.remove('scrolled', 'glass');
        }
    });

    // MOBILE MENU TOGGLE
    if (menuBtn && mobileMenu && closeBtn) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        });

        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = 'auto'; // allow scroll
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // ACTIVE LINK HIGHLIGHTER
    const currentPath = window.location.pathname.split('/').pop();
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // DEMO PAGE LOGIC
    const generateBtn = document.getElementById('generate-btn');
    const demoInitial = document.getElementById('demo-initial');
    const demoLoading = document.getElementById('demo-loading');
    const demoSuccess = document.getElementById('demo-success');

    // Inputs
    const scriptInput = document.getElementById('script-input');
    const topicInput = document.getElementById('topic-input');
    const pdfFile = document.getElementById('pdf-file');
    const pdfFilename = document.getElementById('pdf-filename');

    // State
    let currentMode = 'text'; // 'text', 'pdf', 'topic'
    let selectedAvatar = 'avatar-1';

    // Handle Input Mode Selection
    const modeBtns = document.querySelectorAll('.mode-btn');
    const inputContainers = document.querySelectorAll('.input-mode-container');

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-mode');
            currentMode = mode;

            // Update buttons UI
            modeBtns.forEach(b => b.classList.remove('active', 'bg-indigo-500/20'));
            btn.classList.add('active', 'bg-indigo-500/20');

            // Show correct container
            inputContainers.forEach(container => {
                if (container.id === `input-container-${mode}`) {
                    container.classList.remove('hidden');
                } else {
                    container.classList.add('hidden');
                }
            });
        });
    });

    // Handle Avatar Selection
    const avatarBtns = document.querySelectorAll('.avatar-btn');
    avatarBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            selectedAvatar = btn.getAttribute('data-avatar');
            avatarBtns.forEach(b => {
                b.classList.remove('border-indigo-500', 'scale-105', 'shadow-xl', 'shadow-indigo-500/20');
                b.classList.add('border-transparent');
            });
            btn.classList.add('border-indigo-500', 'scale-105', 'shadow-xl', 'shadow-indigo-500/20');
            btn.classList.remove('border-transparent');
        });
    });

    // Handle PDF File Name Display
    if (pdfFile && pdfFilename) {
        pdfFile.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                pdfFilename.innerText = `Selected: ${e.target.files[0].name}`;
                pdfFilename.classList.add('text-indigo-400');
            } else {
                pdfFilename.innerText = "Drop your PDF here or click to browse";
                pdfFilename.classList.remove('text-indigo-400');
            }
        });
    }

    // Watermark Toggle Logic
    const watermarkToggle = document.getElementById('watermark-toggle');
    const watermarkKnob = document.getElementById('watermark-knob');
    if (watermarkToggle && watermarkKnob) {
        watermarkToggle.addEventListener('click', () => {
            const isTargetOn = watermarkToggle.getAttribute('data-state') === 'off';
            if (isTargetOn) {
                // Turn ON
                watermarkToggle.setAttribute('data-state', 'on');
                watermarkToggle.classList.replace('bg-slate-600', 'bg-emerald-500');
                watermarkToggle.classList.replace('shadow-[0_0_10px_rgba(255,255,255,0.1)]', 'shadow-[0_0_10px_rgba(16,185,129,0.3)]');
                watermarkKnob.classList.replace('translate-x-0', 'translate-x-6');
            } else {
                // Turn OFF
                watermarkToggle.setAttribute('data-state', 'off');
                watermarkToggle.classList.replace('bg-emerald-500', 'bg-slate-600');
                watermarkToggle.classList.replace('shadow-[0_0_10px_rgba(16,185,129,0.3)]', 'shadow-[0_0_10px_rgba(255,255,255,0.1)]');
                watermarkKnob.classList.replace('translate-x-6', 'translate-x-0');
            }
        });
    }

    // Modal Handling (General)
    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            setTimeout(() => modal.classList.add('opacity-100'), 10);
            const content = modal.querySelector('.glass');
            if (content) content.classList.replace('scale-95', 'scale-100');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeModalFunc = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('opacity-100');
            const content = modal.querySelector('.glass');
            if (content) content.classList.replace('scale-100', 'scale-95');
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    };

    // Quick Actions Logic
    const btnStudioAssets = document.getElementById('btn-studio-assets');
    const btnRenderHistory = document.getElementById('btn-render-history');

    if (btnStudioAssets) {
        btnStudioAssets.addEventListener('click', () => openModal('modal-studio-assets'));
    }

    if (btnRenderHistory) {
        btnRenderHistory.addEventListener('click', () => openModal('modal-render-history'));
    }

    // Close Modals on click outside or close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('[id^="modal-"]');
            if (modal) closeModalFunc(modal.id);
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.id && e.target.id.startsWith('modal-')) {
            closeModalFunc(e.target.id);
        }
    });

    if (generateBtn && demoInitial && demoLoading && demoSuccess) {
        let isGenerating = false;

        generateBtn.addEventListener('click', async () => {
            if (isGenerating) return;

            // Validation based on mode
            if (currentMode === 'text' && !scriptInput.value.trim()) {
                showToast("Please enter your video script to continue.", "warning");
                return;
            } else if (currentMode === 'topic' && !topicInput.value.trim()) {
                showToast("Please enter a topic first!", "warning");
                return;
            } else if (currentMode === 'pdf' && (!pdfFile.files || pdfFile.files.length === 0)) {
                showToast("Please upload a PDF file first!", "warning");
                return;
            }

            // Start loading simulation
            isGenerating = true;
            generateBtn.disabled = true;
            generateBtn.classList.add('opacity-50', 'cursor-not-allowed');

            demoInitial.classList.add('hidden');
            demoLoading.classList.remove('hidden');

            const statusMessages = [
                { text: "Initializing G5 Neural Cluster...", delay: 0 },
                { text: "Parsing Input Data (PDF/Text)...", delay: 1000 },
                { text: "Generating LLM Script Content...", delay: 2000 },
                { text: "Synthesizing AI Voice Profile...", delay: 3500 },
                { text: "Aligning Lip-Sync Keyframes...", delay: 5000 },
                { text: "Rendering 4K Buffer...", delay: 6500 },
                { text: "Finalizing MP4 Container...", delay: 8000 }
            ];

            const statusEl = demoLoading.querySelector('p');
            const titleEl = demoLoading.querySelector('h4');
            const telemetryLogs = document.getElementById('telemetry-logs');
            const telemetryWaiting = document.getElementById('telemetry-waiting');

            if (telemetryWaiting) telemetryWaiting.remove();

            statusMessages.forEach((msg, index) => {
                setTimeout(() => {
                    if (statusEl) statusEl.innerText = msg.text;
                    generateBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-3"></i>${msg.text.split('...')[0]}`;

                    if (telemetryLogs) {
                        const evtCodes = ['[conn]', '[data]', '[llm]', '[tts]', '[sync]', '[gpu]', '[proc]'];
                        const evtColors = ['border-purple-500', 'border-indigo-400', 'border-cyan-400', 'border-emerald-400', 'border-amber-400', 'border-rose-400', 'border-green-500'];
                        const textColors = ['text-purple-400', 'text-indigo-300', 'text-cyan-300', 'text-emerald-300', 'text-amber-300', 'text-rose-300', 'text-green-400'];

                        const newLog = document.createElement('p');
                        newLog.className = `pl-3 border-l-2 ${evtColors[index] || 'border-slate-500'}`;
                        newLog.innerHTML = `<span class="${textColors[index] || 'text-slate-400'} font-bold">${evtCodes[index] || '[sys]'}</span> <span class="text-slate-300">${msg.text}</span>`;
                        telemetryLogs.appendChild(newLog);
                        telemetryLogs.scrollTop = telemetryLogs.scrollHeight;
                    }
                }, msg.delay);
            });

            // Finalize after 9 seconds
            setTimeout(() => {
                demoLoading.classList.add('hidden');
                demoSuccess.classList.remove('hidden');

                generateBtn.innerHTML = '<i class="fas fa-check mr-3"></i>Generation Complete!';
                generateBtn.classList.remove('opacity-50', 'cursor-not-allowed');
                generateBtn.classList.add('bg-green-600');

                showToast("AI Avatar Video Rendered Successfully!", "success");
                isGenerating = false;

                // Update Modals with new generation data
                const renderHistoryList = document.getElementById('render-history-list');
                const studioAssetsList = document.getElementById('studio-assets-list');
                
                // Construct a filename from input
                let filename = "GenAI_Video_Render.mp4";
                if (currentMode === 'text' && scriptInput.value.trim()) {
                    filename = scriptInput.value.trim().split(' ').slice(0, 3).join('_').replace(/[^a-zA-Z0-9_]/g, '') + ".mp4";
                } else if (currentMode === 'topic' && topicInput.value.trim()) {
                    filename = topicInput.value.trim().split(' ').slice(0, 3).join('_').replace(/[^a-zA-Z0-9_]/g, '') + ".mp4";
                }

                if (renderHistoryList) {
                    const historyItem = document.createElement('div');
                    historyItem.className = "flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 animate-fade-in gap-4";
                    historyItem.innerHTML = `
                        <div class="flex items-center gap-4 min-w-0">
                            <div class="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shadow-lg flex-shrink-0 leading-none"><i class="fa-solid fa-check"></i></div>
                            <div class="min-w-0">
                                <p class="text-white font-bold text-sm truncate">${filename}</p>
                                <p class="text-[10px] text-slate-500 uppercase tracking-widest truncate">Completed: Just now</p>
                            </div>
                        </div>
                        <button class="text-[10px] font-bold text-sky-400 uppercase tracking-widest hover:underline flex-shrink-0">Download</button>
                    `;
                    renderHistoryList.prepend(historyItem);
                }

                if (studioAssetsList) {
                    const assetItem = document.createElement('div');
                    assetItem.className = "group relative aspect-video rounded-2xl overflow-hidden border border-white/20 bg-white/5 cursor-pointer animate-fade-in";
                    assetItem.innerHTML = `
                        <img src="images/hero.png" class="w-full h-full object-cover opacity-60 group-hover:scale-110 transition duration-500" alt="Asset">
                        <div class="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                            <i class="fa-solid fa-play text-white text-2xl"></i>
                        </div>
                        <div class="absolute bottom-3 left-3 right-3 text-[10px] font-bold text-white uppercase tracking-widest bg-black/50 p-1 rounded-md text-center truncate">${filename}</div>
                        <div class="absolute top-2 right-2 px-2 py-1 bg-emerald-500 text-white text-[8px] font-bold uppercase rounded-md shadow-lg">New</div>
                    `;
                    studioAssetsList.prepend(assetItem);
                }
            }, 9500);
        });
    }

    // CONTACT FORM VALIDATION
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('full-name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            if (!name.value || !email.value || !message.value) {
                showToast("All fields are required!", "error");
                return;
            }

            if (!validateEmail(email.value)) {
                showToast("Invalid email address!", "error");
                return;
            }

            // Success state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerText = "Message Sent!";
                showToast("Thank you! We'll reach out soon.", "success");
                setTimeout(() => {
                    submitBtn.innerText = "Command Send Signal";
                    submitBtn.disabled = false;
                }, 1500);
            }, 1500);
        });
    }

    // MODAL LOGIC (DEMO VIDEO)
    const modalTrigger = document.querySelector('[data-modal="demo-video"]');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModal = document.getElementById('close-modal');

    if (modalTrigger && modalOverlay && closeModal) {
        modalTrigger.addEventListener('click', () => {
            modalOverlay.classList.remove('hidden');
            modalOverlay.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });

        const hideModal = () => {
            modalOverlay.classList.add('hidden');
            modalOverlay.classList.remove('flex');
            document.body.style.overflow = 'auto';
        };

        closeModal.addEventListener('click', hideModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) hideModal();
        });
    }

    // SWIPER INITIALIZATION
    if (typeof Swiper !== 'undefined') {
        new Swiper(".testimonialsSwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            autoplay: {
                delay: 3500,
                disableOnInteraction: false,
            },
            breakpoints: {
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
            },
        });
    }
});

// UTILITY FUNCTIONS
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function showToast(message, type = "success") {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 glass rounded-3xl flex items-center space-x-4 shadow-2xl transition duration-500 transform translate-y-20 border-white/20`;

    let iconClass = "fas fa-check-circle text-green-500";
    if (type === "error") iconClass = "fas fa-exclamation-circle text-red-500";
    if (type === "warning") iconClass = "fas fa-triangle-exclamation text-yellow-500";

    toast.innerHTML = `
        <i class="${iconClass} text-xl"></i>
        <span class="text-sm font-bold tracking-wide">${message}</span>
    `;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-y-20');
        toast.classList.add('translate-y-0');
    }, 100);

    // Animate out
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => toast.remove(), 600);
    }, 4000);
}
