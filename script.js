// ===== Projects Data =====
const projectsData = [
    {
        title: "RuralPlan – Production Planning Support System for Rural Entrepreneurs",
        badge: "College Project",
        description: "Helps rural entrepreneurs make better production planning decisions using demand, weather and available resources.",
        bullets: [
            "Demand forecasting using a 3-month moving average",
            "Supabase for authentication and data",
            "Explored weather data integration",
            "Supports English, Hindi and Marathi",
            "Solves a practical problem for rural entrepreneurs"
        ],
        techTags: ["Supabase"],
        image: "assets/ruralplan.png",
        liveUrl: "https://ruralplan-aid-agt8.vercel.app/",
        githubUrl: "https://github.com/Dhruv9699/ruralplan-aid"
    },
    {
        title: "Nextcut: Salon and Barber Booking Platform",
        badge: "Full-Stack Project",
        description: "Booking platform where customers find salons, choose a barber, see live free slots and book, and owners manage their shop, team, bookings and UPI payments.",
        bullets: [
            "Per-barber calendars with PostgreSQL exclusion constraints, so double booking is impossible",
            "Booking, cancel and payment rules enforced in SQL functions with Row Level Security",
            "Separate shop and barber reviews, only after a completed booking",
            "UPI QR payment with a hold timer and retry flow",
            "Map pin picker with OpenStreetMap, plus a no-signup demo mode"
        ],
        techTags: ["React", "Vite", "Supabase", "PostgreSQL", "Leaflet"],
        image: "assets/nextcut.png",
        liveUrl: "https://nextcut-salon-barber-booking-platfo-henna.vercel.app/",
        githubUrl: "https://github.com/Dhruv9699/Nextcut-Salon-Barber-Booking-Platform"
    }
];

// ===== Projects Carousel =====
(function() {
    const carousel = document.getElementById('projectsCarousel');
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const playPauseBtn = document.getElementById('carouselPlayPause');

    if (!carousel || !track) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const AUTO_ADVANCE_INTERVAL = 5000;

    let currentIndex = 0;
    let isPaused = false;
    let autoAdvanceTimer = null;
    let progressRafId = null;
    let progressStart = 0;
    let cards = [];
    let dots = [];

    // ── drag / swipe state ────────────────────────────────────────────────────
    let isDragging = false;
    let dragStartX = 0;
    let dragDeltaX = 0;
    let dragRafId = null;
    let translateBase = 0;   // translateX before the current drag started
    // A gesture counts as a "click" only if the pointer barely moved
    const DRAG_CLICK_THRESHOLD = 6; // px

    // ── Render ────────────────────────────────────────────────────────────────
    function render() {
        track.innerHTML = '';
        dotsContainer.innerHTML = '';

        projectsData.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = `carousel-card${index === 0 ? ' active' : ''}`;
            card.setAttribute('role', 'tabpanel');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label',
                `Project ${index + 1} of ${projectsData.length}: ${project.title}`);

            card.innerHTML = `
                <div class="carousel-card-content">
                    <div class="carousel-card-left">
                        <span class="project-badge">${project.badge}</span>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <ul class="project-bullets">
                            ${project.bullets.map(b => `<li>${b}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="carousel-card-right">
                        <div class="carousel-card-image-wrapper">
                            <img src="${project.image}"
                                 alt="${project.title} screenshot"
                                 class="carousel-card-image"
                                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="carousel-card-placeholder" style="display:none;">${project.title.split(':')[0]}</div>
                        </div>
                        <div class="carousel-card-footer">
                            <div class="project-tech-tags">
                                ${project.techTags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                            </div>
                            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer"
                               class="project-github-btn"
                               aria-label="View GitHub repository for ${project.title}">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                </svg>
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
                <div class="carousel-progress-bar">
                    <div class="carousel-progress-fill"></div>
                </div>
            `;

            track.appendChild(card);
        });

        cards = Array.from(track.querySelectorAll('.carousel-card'));

        projectsData.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `carousel-dot${index === 0 ? ' active' : ''}`;
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Go to project ${index + 1}`);
            dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            dotsContainer.appendChild(dot);
        });

        dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));
    }

    // ── Geometry ──────────────────────────────────────────────────────────────
    function getCardStep() {
        if (!cards.length) return 0;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return cards[0].offsetWidth + gap;
    }

    function translateForIndex(index) {
        return -index * getCardStep();
    }

    function applyTranslate(x, animated) {
        track.style.transition = animated ? '' : 'none';
        track.style.transform = `translateX(${x}px)`;
        if (!animated) {
            // force reflow so the next assignment re-enables the transition
            track.offsetHeight; // eslint-disable-line no-unused-expressions
            track.style.transition = '';
        }
    }

    // ── Slide ─────────────────────────────────────────────────────────────────
    function goToSlide(index, instant) {
        if (index < 0) index = projectsData.length - 1;
        if (index >= projectsData.length) index = 0;

        currentIndex = index;
        translateBase = translateForIndex(currentIndex);
        applyTranslate(translateBase, !instant && !prefersReducedMotion);

        cards.forEach((card, i) => card.classList.toggle('active', i === currentIndex));
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
            dot.setAttribute('aria-selected', String(i === currentIndex));
        });

        // Restart the timer (never pauses on nav — only on the pause button)
        if (!isPaused && !prefersReducedMotion) {
            startAutoAdvance();
        } else {
            resetProgressBar();
        }
    }

    // ── Progress bar ──────────────────────────────────────────────────────────
    function resetProgressBar() {
        const fill = cards[currentIndex] && cards[currentIndex].querySelector('.carousel-progress-fill');
        if (fill) fill.style.width = '0%';
    }

    function runProgress() {
        if (isPaused || prefersReducedMotion) return;

        const fill = cards[currentIndex] && cards[currentIndex].querySelector('.carousel-progress-fill');
        if (!fill) return;

        const elapsed = Date.now() - progressStart;
        const pct = Math.min((elapsed / AUTO_ADVANCE_INTERVAL) * 100, 100);
        fill.style.width = `${pct}%`;

        if (pct < 100) {
            progressRafId = requestAnimationFrame(runProgress);
        }
    }

    // ── Auto-advance ──────────────────────────────────────────────────────────
    function stopAutoAdvance() {
        clearTimeout(autoAdvanceTimer);
        autoAdvanceTimer = null;
        if (progressRafId) {
            cancelAnimationFrame(progressRafId);
            progressRafId = null;
        }
    }

    function startAutoAdvance() {
        stopAutoAdvance();
        if (isPaused || prefersReducedMotion) return;

        resetProgressBar();
        progressStart = Date.now();
        progressRafId = requestAnimationFrame(runProgress);

        autoAdvanceTimer = setTimeout(() => {
            goToSlide(currentIndex + 1, false);
        }, AUTO_ADVANCE_INTERVAL);
    }

    // ── Pause / Play button ───────────────────────────────────────────────────
    function togglePause() {
        isPaused = !isPaused;
        const pauseIcon = playPauseBtn.querySelector('.pause-icon');
        const playIcon  = playPauseBtn.querySelector('.play-icon');

        if (isPaused) {
            stopAutoAdvance();
            pauseIcon.style.display = 'none';
            playIcon.style.display  = 'block';
            playPauseBtn.setAttribute('aria-label', 'Play carousel');
            playPauseBtn.setAttribute('aria-pressed', 'true');
        } else {
            pauseIcon.style.display = 'block';
            playIcon.style.display  = 'none';
            playPauseBtn.setAttribute('aria-label', 'Pause carousel');
            playPauseBtn.setAttribute('aria-pressed', 'false');
            startAutoAdvance();
        }
    }

    // ── Drag / swipe ──────────────────────────────────────────────────────────
    function getClientX(e) {
        return e.touches ? e.touches[0].clientX : e.clientX;
    }

    function onDragStart(e) {
        if (prefersReducedMotion) return;
        isDragging = true;
        dragStartX = getClientX(e);
        dragDeltaX = 0;
        translateBase = translateForIndex(currentIndex);
        track.style.transition = 'none';
        // Keep auto-advance running during drag — do NOT stopAutoAdvance()
    }

    function onDragMove(e) {
        if (!isDragging) return;
        dragDeltaX = getClientX(e) - dragStartX;

        const next = translateBase + dragDeltaX;
        // rAF-throttle the DOM write
        cancelAnimationFrame(dragRafId);
        dragRafId = requestAnimationFrame(() => {
            track.style.transform = `translateX(${next}px)`;
        });
    }

    function onDragEnd() {
        if (!isDragging) return;
        isDragging = false;
        cancelAnimationFrame(dragRafId);
        track.style.transition = '';

        const step = getCardStep();
        if (step > 0 && Math.abs(dragDeltaX) > step * 0.2) {
            goToSlide(dragDeltaX < 0 ? currentIndex + 1 : currentIndex - 1, false);
        } else {
            // snap back
            applyTranslate(translateBase, !prefersReducedMotion);
        }
    }

    // ── Listeners ─────────────────────────────────────────────────────────────
    function setupListeners() {
        prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1, false));
        nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1, false));
        playPauseBtn.addEventListener('click', togglePause);

        dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i, false)));

        // Keyboard
        carousel.addEventListener('keydown', e => {
            if (e.key === 'ArrowLeft')  { e.preventDefault(); goToSlide(currentIndex - 1, false); }
            if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(currentIndex + 1, false); }
        });

        // Touch
        carousel.addEventListener('touchstart',  onDragStart, { passive: true });
        carousel.addEventListener('touchmove',   onDragMove,  { passive: true });
        carousel.addEventListener('touchend',    onDragEnd);
        carousel.addEventListener('touchcancel', onDragEnd);

        // Mouse drag
        carousel.addEventListener('mousedown', onDragStart);
        window.addEventListener('mousemove',   onDragMove);
        window.addEventListener('mouseup',     () => { if (isDragging) onDragEnd(); });

        // Block browser's native image drag
        track.addEventListener('dragstart', e => e.preventDefault());

        // Card click — opens liveUrl; ignores GitHub button; ignores drags
        cards.forEach((card, index) => {
            card.addEventListener('click', e => {
                // Let GitHub button handle itself
                if (e.target.closest('.project-github-btn')) return;
                // Don't treat a swipe/drag as a click
                if (Math.abs(dragDeltaX) > DRAG_CLICK_THRESHOLD) return;

                const project = projectsData[index];
                if (project.liveUrl) {
                    window.open(project.liveUrl, '_blank', 'noopener noreferrer');
                }
            });
        });

        // Tab-visibility: pause while hidden, resume when visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopAutoAdvance();
            } else if (!isPaused && !prefersReducedMotion) {
                startAutoAdvance();
            }
        });

        // Resize: recalculate position
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => goToSlide(currentIndex, true), 150);
        });
    }

    // ── Init ──────────────────────────────────────────────────────────────────
    render();
    setupListeners();
    if (!prefersReducedMotion) startAutoAdvance();
})();

// ===== Theme Management =====
const themeButtons = document.querySelectorAll('.theme-btn, .footer-theme-btn');
const html = document.documentElement;

// Get saved theme or default to 'dark'
const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

// Theme button event listeners
themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const theme = button.dataset.theme;
        localStorage.setItem('theme', theme);
        applyTheme(theme);
    });
});

function applyTheme(theme) {
    // Update active button (both old and new footer)
    themeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    
    // Apply theme
    if (theme === 'system') {
        const systemPreference = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        html.setAttribute('data-theme', systemPreference);
    } else {
        html.setAttribute('data-theme', theme);
    }
}

// Listen for system theme changes when in system mode
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'system') {
        html.setAttribute('data-theme', e.matches ? 'light' : 'dark');
    }
});

// ===== Interactive Background Grid =====
(function() {
    const canvas = document.getElementById('bg-grid');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d', { alpha: true });
    const html = document.documentElement;
    
    // Alpha and dot constants for tuning
    const BASE_ALPHA_DARK = 0.32;
    const BASE_ALPHA_LIGHT = 0.28;
    const HOVER_ALPHA_DARK = 0.75;
    const HOVER_ALPHA_LIGHT = 0.60;
    const DOT_SPACING = 30;
    const DOT_RADIUS = 1.3;
    const MAX_DISPLACEMENT = 8;
    const HEAT_DECAY = 0.965;
    
    // Configuration
    const CURSOR_RADIUS = 130;
    const SPRING_STIFFNESS = 0.04;
    const DAMPING = 0.9;
    const SETTLE_THRESHOLD = 0.01;
    const SPEED_THRESHOLD = 0.01;
    const SPEED_DECAY = 0.85;
    const SPEED_SMOOTHING = 0.3;
    const SPEED_DIVISOR = 1.2;
    const DIRECTIONAL_PUSH = 0.3;
    
    // Check for reduced motion or touch
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isStatic = prefersReducedMotion || isTouch;
    
    // State
    let dots = [];
    let cols = 0;
    let rows = 0;
    let pointer = { x: -1000, y: -1000, prevX: -1000, prevY: -1000 };
    let speed = 0;
    let speedDirection = { x: 0, y: 0 };
    let lastMoveTime = 0;
    let animationId = null;
    let isAnimating = false;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    
    // Colors based on theme
    function getColors() {
        const isDark = html.getAttribute('data-theme') !== 'light';
        return {
            baseAlpha: isDark ? BASE_ALPHA_DARK : BASE_ALPHA_LIGHT,
            hoverAlpha: isDark ? HOVER_ALPHA_DARK : HOVER_ALPHA_LIGHT
        };
    }
    
    // Initialize canvas size
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        
        // Calculate grid dimensions
        cols = Math.ceil(rect.width / DOT_SPACING) + 2;
        rows = Math.ceil(rect.height / DOT_SPACING) + 2;
        
        // Initialize dots
        dots = [];
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                dots.push({
                    x: col * DOT_SPACING,
                    y: row * DOT_SPACING,
                    ox: 0,
                    oy: 0,
                    vx: 0,
                    vy: 0,
                    heat: 0,
                    rnd: 0.6 + Math.random() * 0.4 // Random factor 0.6 to 1.0
                });
            }
        }
        
        // Draw initial static grid
        drawDots();
    }
    
    // Draw the dots
    function drawDots() {
        const rect = canvas.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        
        const colors = getColors();
        
        // Draw each dot
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            
            // Calculate alpha and radius based on heat
            const alpha = colors.baseAlpha + (colors.hoverAlpha - colors.baseAlpha) * dot.heat;
            const radius = DOT_RADIUS + 0.9 * dot.heat;
            
            ctx.fillStyle = `rgba(144, 70, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(dot.x + dot.ox, dot.y + dot.oy, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Update physics
    function updatePhysics() {
        let allSettled = true;
        
        // Decay speed
        speed *= SPEED_DECAY;
        
        // Compute speed-based force multiplier
        const speedMultiplier = Math.min(speed / SPEED_DIVISOR, 1);
        
        for (let i = 0; i < dots.length; i++) {
            const dot = dots[i];
            const dx = dot.x - pointer.x;
            const dy = dot.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            
            // Add heat based on cursor proximity and speed
            if (dist < CURSOR_RADIUS && speedMultiplier > 0) {
                const heatAdd = (1 - dist / CURSOR_RADIUS) * dot.rnd * speedMultiplier * 0.5;
                dot.heat = Math.min(1, dot.heat + heatAdd);
            }
            
            // Decay heat
            dot.heat *= HEAT_DECAY;
            
            // Apply cursor force (only when moving)
            if (dist < CURSOR_RADIUS && dist > 0 && speedMultiplier > 0) {
                const forceMagnitude = (1 - dist / CURSOR_RADIUS) * MAX_DISPLACEMENT * speedMultiplier;
                
                // Radial push (away from cursor)
                const angle = Math.atan2(dy, dx);
                const radialFx = Math.cos(angle) * forceMagnitude * 0.1;
                const radialFy = Math.sin(angle) * forceMagnitude * 0.1;
                
                // Directional push (along movement direction)
                const directionalFx = speedDirection.x * forceMagnitude * 0.1 * DIRECTIONAL_PUSH;
                const directionalFy = speedDirection.y * forceMagnitude * 0.1 * DIRECTIONAL_PUSH;
                
                dot.vx += radialFx + directionalFx;
                dot.vy += radialFy + directionalFy;
            }
            
            // Apply spring force (pull back to rest)
            const springFx = -dot.ox * SPRING_STIFFNESS;
            const springFy = -dot.oy * SPRING_STIFFNESS;
            dot.vx += springFx;
            dot.vy += springFy;
            
            // Apply damping
            dot.vx *= DAMPING;
            dot.vy *= DAMPING;
            
            // Update position
            dot.ox += dot.vx;
            dot.oy += dot.vy;
            
            // Check if settled
            if (Math.abs(dot.ox) > SETTLE_THRESHOLD || Math.abs(dot.oy) > SETTLE_THRESHOLD ||
                Math.abs(dot.vx) > SETTLE_THRESHOLD || Math.abs(dot.vy) > SETTLE_THRESHOLD ||
                dot.heat > SETTLE_THRESHOLD) {
                allSettled = false;
            }
        }
        
        return allSettled && speed < SPEED_THRESHOLD;
    }
    
    // Animation loop
    function animate() {
        const allSettled = updatePhysics();
        drawDots();
        
        // Stop if everything is settled
        if (allSettled) {
            stopAnimation();
        } else {
            animationId = requestAnimationFrame(animate);
        }
    }
    
    // Start animation
    function startAnimation() {
        if (!isAnimating && !isStatic) {
            isAnimating = true;
            animationId = requestAnimationFrame(animate);
        }
    }
    
    // Stop animation
    function stopAnimation() {
        if (isAnimating) {
            isAnimating = false;
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
            // Draw final static grid
            drawDots();
        }
    }
    
    // Handle pointer move
    function handlePointerMove(e) {
        const now = Date.now();
        const dt = Math.max(now - lastMoveTime, 1);
        
        // Calculate movement
        const dx = e.clientX - pointer.prevX;
        const dy = e.clientY - pointer.prevY;
        const distance = Math.hypot(dx, dy);
        
        // Calculate speed (px per ms)
        const newSpeed = distance / dt;
        
        // Smooth speed
        speed = speed * (1 - SPEED_SMOOTHING) + newSpeed * SPEED_SMOOTHING;
        
        // Update direction (normalized)
        if (distance > 0) {
            speedDirection.x = dx / distance;
            speedDirection.y = dy / distance;
        }
        
        // Update pointer position
        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        lastMoveTime = now;
        
        startAnimation();
    }
    
    // Handle visibility change
    function handleVisibilityChange() {
        if (document.hidden) {
            stopAnimation();
        } else if (!isStatic && speed > SPEED_THRESHOLD) {
            startAnimation();
        }
    }
    
    // Handle theme change
    function handleThemeChange() {
        drawDots();
    }
    
    // Debounced resize
    let resizeTimer;
    function handleResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            resizeCanvas();
        }, 150);
    }
    
    // Initialize
    resizeCanvas();
    
    // Add listeners only if not static
    if (!isStatic) {
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.addEventListener('visibilitychange', handleVisibilityChange);
    }
    
    window.addEventListener('resize', handleResize);
    
    // Listen for theme changes
    const themeObserver = new MutationObserver(handleThemeChange);
    themeObserver.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', handleThemeChange);
})();

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const navCenter = document.getElementById('navCenter');
const navRight = document.querySelector('.nav-right');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navCenter.classList.toggle('active');
    
    // Clone nav-right buttons into mobile menu
    if (hamburger.classList.contains('active') && window.innerWidth <= 768) {
        if (!document.querySelector('.nav-right.mobile-menu')) {
            const mobileMenu = navRight.cloneNode(true);
            mobileMenu.classList.add('mobile-menu');
            navCenter.appendChild(mobileMenu);
        }
    } else {
        const mobileMenu = document.querySelector('.nav-right.mobile-menu');
        if (mobileMenu) {
            mobileMenu.remove();
        }
    }
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navCenter.classList.remove('active');
        const mobileMenu = document.querySelector('.nav-right.mobile-menu');
        if (mobileMenu) {
            mobileMenu.remove();
        }
    });
});

// Handle mobile menu button clicks
document.addEventListener('click', (e) => {
    if (e.target.closest('.nav-right.mobile-menu .btn') || e.target.closest('.nav-right.mobile-menu .icon-btn')) {
        hamburger.classList.remove('active');
        navCenter.classList.remove('active');
        const mobileMenu = document.querySelector('.nav-right.mobile-menu');
        if (mobileMenu) {
            mobileMenu.remove();
        }
    }
});

// ===== Active Section Highlighting =====
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ===== Smooth Scroll Enhancement =====
// This handles smooth scrolling with offset for the fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Respect Prefers-Reduced-Motion =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ===== Intersection Observer for Fade-in Sections =====
const fadeInSections = document.querySelectorAll('.fade-in-section');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Only observe if user doesn't prefer reduced motion
if (!prefersReducedMotion.matches) {
    fadeInSections.forEach(section => {
        sectionObserver.observe(section);
    });
} else {
    // If reduced motion is preferred, make all sections visible immediately
    fadeInSections.forEach(section => {
        section.classList.add('is-visible');
    });
}

// ===== Marquee Animation =====
const marqueeTrack = document.getElementById('marqueeTrack');
const marqueeToggle = document.getElementById('marqueeToggle');

// Clone the marquee items for seamless loop (only if not reduced motion)
if (marqueeTrack && !prefersReducedMotion.matches) {
    const items = Array.from(marqueeTrack.children);
    items.forEach(item => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        marqueeTrack.appendChild(clone);
    });
}

// Marquee toggle functionality
if (marqueeToggle && marqueeTrack && !prefersReducedMotion.matches) {
    const pauseIcon = marqueeToggle.querySelector('.pause-icon');
    const playIcon = marqueeToggle.querySelector('.play-icon');
    
    function toggleMarquee() {
        const isPaused = marqueeTrack.classList.contains('is-paused');
        
        if (isPaused) {
            marqueeTrack.classList.remove('is-paused');
            pauseIcon.style.display = 'block';
            playIcon.style.display = 'none';
            marqueeToggle.setAttribute('aria-label', 'Pause animation');
            marqueeToggle.setAttribute('aria-pressed', 'false');
        } else {
            marqueeTrack.classList.add('is-paused');
            pauseIcon.style.display = 'none';
            playIcon.style.display = 'block';
            marqueeToggle.setAttribute('aria-label', 'Play animation');
            marqueeToggle.setAttribute('aria-pressed', 'true');
        }
    }
    
    // Button click
    marqueeToggle.addEventListener('click', toggleMarquee);
    
    // Touch device: tap on marquee container to toggle
    const marqueeContainer = document.querySelector('.marquee-container');
    if (marqueeContainer && 'ontouchstart' in window) {
        marqueeContainer.addEventListener('touchstart', (e) => {
            // Don't trigger if touching the button
            if (!e.target.closest('.marquee-toggle')) {
                toggleMarquee();
            }
        }, { passive: true });
    }
}

// ===== Certificate Modal =====
const certModal = document.getElementById('certModal');
const certModalTitle = document.getElementById('certModalTitle');
const certModalImage = document.getElementById('certModalImage');
const certModalUdemyBtn = document.getElementById('certModalUdemyBtn');
const certModalDownloadBtn = document.getElementById('certModalDownloadBtn');
const certModalClose = document.querySelector('.cert-modal-close');
const certModalOverlay = document.querySelector('.cert-modal-overlay');
const certButtons = document.querySelectorAll('[data-cert]');

let lastFocusedElement = null;

function openCertModal(imagePath, title, udemyUrl = null) {
    lastFocusedElement = document.activeElement;
    
    // Set modal content
    certModalTitle.textContent = title;
    certModalImage.src = imagePath;
    certModalImage.alt = title;
    certModalImage.style.display = 'block';
    
    // Extract filename and create download filename
    const fileName = imagePath.split('/').pop();
    const downloadFileName = `Dhruv-Joshi-${fileName.replace('.png', '-certificate.png')}`;
    certModalDownloadBtn.href = imagePath;
    certModalDownloadBtn.download = downloadFileName;
    certModalDownloadBtn.style.display = 'inline-block';
    
    // Reset error state
    const errorMsg = certModal.querySelector('.cert-error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
    
    // Show/hide Udemy button
    if (udemyUrl) {
        certModalUdemyBtn.href = udemyUrl;
        certModalUdemyBtn.style.display = 'inline-block';
    } else {
        certModalUdemyBtn.style.display = 'none';
    }
    
    // Show modal
    certModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Trigger animation
    requestAnimationFrame(() => {
        certModal.classList.add('is-open');
    });
    
    // Focus close button
    certModalClose.focus();
}

// Image error handler
certModalImage.addEventListener('error', function() {
    this.style.display = 'none';
    certModalDownloadBtn.style.display = 'none';
    
    // Show error message
    const errorMsg = document.createElement('div');
    errorMsg.className = 'cert-error-message';
    errorMsg.textContent = `Certificate image not found: ${this.src}`;
    
    const container = this.parentElement;
    if (!container.querySelector('.cert-error-message')) {
        container.appendChild(errorMsg);
    }
});

function closeCertModal() {
    certModal.classList.remove('is-open');
    certModalImage.classList.remove('is-zoomed');
    
    setTimeout(() => {
        certModal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Return focus
        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }, 250);
}

// Open modal on button click
certButtons.forEach(button => {
    button.addEventListener('click', () => {
        const imagePath = button.getAttribute('data-cert');
        const title = button.getAttribute('data-cert-title');
        const udemyUrl = button.getAttribute('data-cert-url');
        openCertModal(imagePath, title, udemyUrl);
    });
});

// Close modal
certModalClose.addEventListener('click', closeCertModal);
certModalOverlay.addEventListener('click', closeCertModal);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('is-open')) {
        closeCertModal();
    }
});

// Image zoom toggle
certModalImage.addEventListener('click', () => {
    certModalImage.classList.toggle('is-zoomed');
});

// Focus trap
certModal.addEventListener('keydown', (e) => {
    if (!certModal.classList.contains('is-open')) return;
    
    if (e.key === 'Tab') {
        const focusableElements = certModal.querySelectorAll(
            'button:not([disabled]), a[href]:not([disabled])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
});

// ===== Scroll-Driven Path Line =====
(function() {
    const pathLine    = document.querySelector('.path-line');
    const pathFill    = document.querySelector('.path-fill');
    const pathTrack   = document.querySelector('.path-track');
    const pathTip     = document.querySelector('.path-tip');
    const pathNodes   = document.querySelectorAll('.path-node');
    const contactPanel  = document.getElementById('contactPanel');
    const contactTitle  = document.querySelector('.contact-title');
    const contactSub    = document.querySelector('.contact-subtitle');
    const contactBtns   = document.querySelectorAll('.contact-btn');

    if (!pathLine || !contactPanel) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── Cached geometry (never read in the scroll handler) ──────────────────
    let lineTop      = 0;   // page-y of .path-line top (= top of #about)
    let lineHeight   = 0;   // px from lineTop to originY
    let originY      = 0;   // page-y of contact panel top  = line endpoint
    let originX      = 0;   // page-x of the line's centre axis
    let originXPanel = 0;   // originX relative to panel left edge
    let panelHeight  = 0;
    let maxRadius    = 0;
    let nodePositions = [];

    function isMobile() {
        return window.innerWidth < 768;
    }

    function getLineX() {
        // On mobile the line is at left:12px; on desktop it is centred
        if (isMobile()) return 12;
        return window.innerWidth / 2;
    }

    function cacheGeometry() {
        // Line container top (must be measured before we override height)
        const mainEl = pathLine.parentElement;
        const mainRect = mainEl.getBoundingClientRect();
        lineTop = mainRect.top + window.scrollY;

        // Origin = top of contact panel in page coordinates
        const panelRect = contactPanel.getBoundingClientRect();
        originY      = panelRect.top + window.scrollY;
        panelHeight  = panelRect.height;

        // Line height: from lineTop to originY
        lineHeight = originY - lineTop;

        // Apply height to the line container and its children
        pathLine.style.height  = lineHeight + 'px';
        pathFill.style.height  = lineHeight + 'px';
        pathTrack.style.height = lineHeight + 'px';

        // X position of the line's axis (page coordinates)
        originX = getLineX();

        // X relative to panel left edge (for clip-path at)
        originXPanel = originX - panelRect.left;

        // Max radius: corner farthest from origin
        const panelWidth = panelRect.width;
        maxRadius = Math.hypot(
            Math.max(originXPanel, panelWidth - originXPanel),
            panelHeight
        ) + 2;

        // Set CSS variable on panel for the circle's x origin
        contactPanel.style.setProperty('--ox', originXPanel + 'px');

        // Node positions (offset from lineTop)
        nodePositions = [];
        const sections = ['about', 'skills', 'projects', 'education', 'certifications'];
        sections.forEach((id, i) => {
            const section = document.getElementById(id);
            if (!section) return;
            const heading = section.querySelector('.section-title');
            if (!heading) return;
            const headingRect = heading.getBoundingClientRect();
            const y = headingRect.top + window.scrollY - lineTop;
            nodePositions.push({ y, element: pathNodes[i] });
            if (pathNodes[i]) pathNodes[i].style.top = y + 'px';
        });
    }

    // ── Easing ───────────────────────────────────────────────────────────────
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    // ── Frame update (transforms only, no layout reads) ──────────────────────
    let ticking = false;

    function updatePath() {
        const scrollY  = window.scrollY;
        const vh       = window.innerHeight;

        // 1. Tip position: clamp between lineTop and originY
        const rawTipPageY = scrollY + vh * 0.6;
        const tipPageY    = Math.max(lineTop, Math.min(originY, rawTipPageY));
        const tipY        = tipPageY - lineTop;          // offset from line top

        // 2. Fill scaleY
        const fillScale = lineHeight > 0 ? tipY / lineHeight : 0;
        pathFill.style.transform  = `translateX(-50%) scaleY(${fillScale})`;

        // 3. Tip dot position (translateY only; CSS pulse handles scale/opacity)
        pathTip.style.setProperty('--ty', tipY + 'px');
        pathTip.style.transform = `translate(-50%, ${tipY}px)`;

        // 4. Nodes: activate when tip has passed them
        nodePositions.forEach(({ y, element }) => {
            if (element) element.classList.toggle('active', tipY >= y);
        });

        // 5. Circle reveal — only after tip reaches origin
        //    D is chosen so p2 reaches 1 before maxScroll, even on short pages
        const maxScroll = Math.max(1,
            document.documentElement.scrollHeight - vh);
        const D = Math.max(1, Math.min(
            vh * 0.9,
            (maxScroll + vh * 0.6 - originY) * 0.85
        ));
        const p2Raw   = (rawTipPageY - originY) / D;
        const p2      = Math.max(0, Math.min(1, p2Raw));
        const p2Eased = easeOutCubic(p2);
        // 1.05 × maxRadius guarantees full coverage; at p2 ≥ 0.98 drop clip-path
        const radius  = p2Eased * maxRadius * 1.05;

        if (p2 <= 0) {
            // Completely hidden — no purple sliver
            contactPanel.style.visibility = 'hidden';
            contactPanel.style.clipPath   = '';
            contactPanel.style.setProperty('--r', '0px');
        } else if (p2 >= 0.98) {
            // Fully open — remove clip-path so bottom corners are never cut
            contactPanel.style.visibility = 'visible';
            contactPanel.style.clipPath   = 'none';
            contactPanel.style.setProperty('--r', maxRadius * 1.05 + 'px');
        } else {
            contactPanel.style.visibility = 'visible';
            contactPanel.style.clipPath   = '';
            contactPanel.style.setProperty('--r', radius + 'px');
        }

        // 6. Tip dot: fade out once circle is bigger than the dot (R > 24px)
        const tipOpacity = p2 > 0.05 ? Math.max(0, 1 - (p2 - 0.05) / 0.05) : 1;
        pathTip.style.opacity = tipOpacity;

        // 7. Content fade-in
        const contentVisible = p2 > 0.55;
        if (contactTitle) contactTitle.classList.toggle('visible', contentVisible);
        if (contactSub)   contactSub.classList.toggle('visible', contentVisible);
        contactBtns.forEach(btn => btn.classList.toggle('visible', contentVisible));

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updatePath);
            ticking = true;
        }
    }

    // ── Resize ───────────────────────────────────────────────────────────────
    let resizeTimer;
    function handleResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            cacheGeometry();
            updatePath();
        }, 150);
    }

    // ── Init ─────────────────────────────────────────────────────────────────
    function init() {
        cacheGeometry();
        updatePath();
    }

    function initAfterLoad() {
        // Double-delay: fonts + images settle layout before we cache
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                setTimeout(init, 120);
                // Second pass after footer renders fully
                setTimeout(init, 600);
            });
        } else {
            setTimeout(init, 300);
            setTimeout(init, 800);
        }
    }

    if (prefersReducedMotion) {
        // Static: fully visible panel, no clip-path (CSS handles it)
        contactPanel.style.visibility = 'visible';
        // Fill nodes
        pathNodes.forEach(n => n && n.classList.add('active'));
        return;
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('load', initAfterLoad);

    // Also run on DOMContentLoaded for a first pass
    initAfterLoad();
})();

// ===== Hero Rotator =====
(function () {
    const rotator = document.getElementById('heroRotator');
    if (!rotator) return;

    // Respect prefers-reduced-motion — CSS already shows item[0] statically
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const track = rotator.querySelector('.rotator-track');
    const items = Array.from(rotator.querySelectorAll('.rotator-item'));
    const INTERVAL = 2000;   // ms between swaps
    const ANIM_DUR = 500;    // matches CSS transition duration

    let current = 0;
    let intervalId = null;
    let paused = false;

    // ── Width sync ────────────────────────────────────────────────────────────
    // Temporarily make all items visible (but off-screen) so offsetWidth is real
    function measureAndSetWidth(index) {
        const item = items[index];

        // Force layout visibility off-screen to get a real offsetWidth
        const prev = item.style.cssText;
        item.style.cssText = 'position:absolute;opacity:0;transform:none;filter:none;visibility:visible;';
        const w = item.offsetWidth;
        item.style.cssText = prev;

        rotator.style.width = w + 'px';
        track.style.width   = w + 'px';
    }

    function syncWidth() {
        measureAndSetWidth(current);
    }

    // ── Rotation step ─────────────────────────────────────────────────────────
    function step() {
        const outgoing = items[current];
        current = (current + 1) % items.length;
        const incoming = items[current];

        // 1. Mark outgoing as leaving (flies up)
        outgoing.classList.remove('is-active');
        outgoing.classList.add('is-leaving');

        // 2. Snap incoming to bottom-hidden before activating
        //    (remove any leftover state classes first)
        incoming.classList.remove('is-leaving');
        // A rAF ensures the browser registers the starting state
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Update container width to incoming item's width
                measureAndSetWidth(current);

                // Activate incoming — CSS transition flies it in from below
                incoming.classList.add('is-active');

                // After animation finishes, clean up leaving class
                setTimeout(() => {
                    outgoing.classList.remove('is-leaving');
                }, ANIM_DUR);
            });
        });
    }

    // ── Start / stop helpers ──────────────────────────────────────────────────
    function start() {
        if (intervalId) return;
        intervalId = setInterval(step, INTERVAL);
    }

    function stop() {
        clearInterval(intervalId);
        intervalId = null;
    }

    // ── Visibility pause ──────────────────────────────────────────────────────
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stop();
            paused = true;
        } else if (paused) {
            paused = false;
            start();
        }
    });

    // ── Resize: re-measure so the width stays correct at any viewport ─────────
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(syncWidth, 150);
    });

    // ── Init: set width once fonts are ready, then start the interval ─────────
    function init() {
        syncWidth();
        start();
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(init);
    } else {
        // Fallback for browsers without fonts.ready
        window.addEventListener('load', init);
    }
})();

// ===== Skills Cursor Glow Effect =====
const skillCards = document.querySelectorAll('.skill-card-glow');
const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (supportsHover && !prefersReducedMotion.matches) {
    skillCards.forEach(card => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            
            card.style.setProperty('--mx', `${mx}px`);
            card.style.setProperty('--my', `${my}px`);
        });
    });
}

// ===== Background Animation Pause on Tab Hidden =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        html.classList.add('bg-paused');
    } else {
        html.classList.remove('bg-paused');
    }
});


