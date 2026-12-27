/* ==========================================================================
   M. Haroon Nawaz — Zero-Scroll 3D Flip Dashboard Engine
   ========================================================================== */

(() => {
    'use strict';

    const PROJECTS = [
        {
            id: 1,
            name: 'OneNest',
            title: 'OneNest | All-in-one digital hub',
            category: 'AI Application',
            description:
                'OneNest is your all-in-one digital hub designed for simplicity, speed, and productivity. Whether you are a student, developer, or productivity enthusiast, OneNest brings together the tools you need in one place.',
            image: 'onenest.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'AI API'],
            demoLink: 'https://haroon-90.github.io/OneNest/',
            codeLink: 'https://github.com/haroon-90/OneNest',
        },
        {
            id: 2,
            name: 'BoloToh',
            title: 'BoloToh | AI Chatbot',
            category: 'AI Application',
            description:
                'BoloToh is a creative web app where your words turn into magic. Share a few details—like your name, age, favorite color, or mood—and BoloToh generates a personalized poem, motivation, roast, story, introduction, or AI advice.',
            image: 'bolotoh.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'AI API'],
            demoLink: 'https://haroon-90.github.io/BoloToh/',
            codeLink: 'https://github.com/haroon-90/BoloToh',
        },
        {
            id: 3,
            name: 'QuickQuiz',
            title: 'QuickQuiz | AI Quiz Generator',
            category: 'AI Application',
            description:
                'QuickQuiz is an AI quiz generator that creates customized multiple-choice quizzes on any topic. Enter a topic to generate questions and answers, take the quiz interactively, and receive instant feedback.',
            image: 'quickquiz.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'AI API'],
            demoLink: 'https://haroon-90.github.io/QuickQuiz/',
            codeLink: 'https://github.com/haroon-90/QuickQuiz',
        },
        {
            id: 4,
            name: 'Portfolio',
            title: 'Portfolio Website',
            category: 'Interface Design',
            description:
                'A responsive portfolio website built with clean frontend architecture. Features smooth scrolling, adaptive multi-device layouts, and a working contact flow.',
            image: 'portfolio.png',
            tags: ['HTML', 'CSS', 'JavaScript'],
            demoLink: 'https://haroon90.w3spaces.com/',
            codeLink: 'https://github.com/haroon-90/Portfolio',
        },
        {
            id: 5,
            name: 'Taskify',
            title: 'Taskify | To-Do List App',
            category: 'Web Application',
            description:
                'A React-based To-Do List application allowing users to add, edit, mark as complete, and delete tasks. Demonstrates clean React state management and interactive UI fundamentals.',
            image: 'taskify.png',
            tags: ['React', 'JavaScript', 'CSS', 'Tailwind CSS'],
            demoLink: 'https://haroon-90.github.io/To-Do-React/',
            codeLink: 'https://github.com/haroon-90/To-Do-React',
        },
        {
            id: 6,
            name: 'Weather App',
            title: 'Weather App',
            category: 'Web Application',
            description:
                'A sleek, responsive weather dashboard built with HTML, CSS, and JavaScript. Fetches live conditions from a weather API by city input, presenting temperature and key metrics smoothly across all screen sizes.',
            image: 'weatherapp.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
            demoLink: 'https://haroon-90.github.io/Weather-App/',
            codeLink: 'https://github.com/haroon-90/Weather-App',
        },
        {
            id: 7,
            name: 'E-Commerce',
            title: 'E-Commerce Website',
            category: 'Interface Design',
            description:
                'The Sweet Tooth Bakery storefront showcases a modern, approachable e-commerce layout focused on simplicity, elegance, and easy browsing of bakery products, brand story, and contact details.',
            image: 'bakery.png',
            tags: ['HTML', 'CSS', 'JavaScript'],
            demoLink: 'https://haroon-90.github.io/Sweet-Tooth-Bakery/',
            codeLink: 'https://github.com/haroon-90/Sweet-Tooth-Bakery',
        },
    ];

    const FRONTEND_SKILLS = [
        { name: 'HTML5', note: 'Semantic & Accessible Markup' },
        { name: 'CSS3', note: 'Grid, Flexbox & 3D Transforms' },
        { name: 'JavaScript', note: 'ES6+, Async APIs & DOM' },
        { name: 'React', note: 'Hooks, State & Components' },
        { name: 'Tailwind CSS', note: 'Utility-First Design Systems' },
    ];

    const BACKEND_SKILLS = [
        { name: 'Node.js', note: 'Runtime & Server Architecture' },
        { name: 'Express.js', note: 'REST APIs & Middleware' },
        { name: 'MongoDB', note: 'Document Data Modeling' },
        { name: 'Python', note: 'Scripting & Automation' },
        { name: 'C++', note: 'Data Structures & Logic' },
    ];

    const SECTION_ORDER = ['home', 'skills', 'about', 'contact'];
    const VALID_THEMES = new Set(['dark', 'ocean', 'autumn', 'green', 'purple']);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const state = {
        view: 'home', // 'home' | 'skills' | 'about' | 'contact' | 'project'
        projectIdx: 0,
        activeFaceKey: 'a',
        flipping: false,
        flipTimer: null,
    };

    const els = {
        sidebar: document.getElementById('dashSidebar'),
        sidebarScrim: document.getElementById('sidebarScrim'),
        sidebarClose: document.getElementById('sidebarClose'),
        menuToggle: document.getElementById('menuToggle'),
        sidebarProjects: document.getElementById('sidebarProjects'),
        crumbCurrent: document.getElementById('crumbCurrent'),
        flipper: document.getElementById('stageFlipper'),
        faceA: document.getElementById('faceA'),
        faceB: document.getElementById('faceB'),
        prevViewBtn: document.getElementById('prevViewBtn'),
        nextViewBtn: document.getElementById('nextViewBtn'),
        footerPos: document.getElementById('footerPos'),
        themeBtns: document.querySelectorAll('#themeButtons .theme-swatch'),
        lightbox: document.getElementById('lightbox'),
        lightboxTitle: document.getElementById('lightboxTitle'),
        lightboxImg: document.getElementById('lightboxImg'),
        lightboxClose: document.getElementById('lightboxClose'),
        toast: document.getElementById('toast'),
    };

    /* ---------- Utilities ---------- */
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function viewOrderKey(view, projectIdx = 0) {
        if (view === 'home') return 0;
        if (view === 'skills') return 1;
        if (view === 'about') return 2;
        if (view === 'contact') return 3;
        return 10 + projectIdx;
    }

    let toastTimer = null;
    function showToast(msg) {
        if (!els.toast) return;
        els.toast.textContent = msg;
        els.toast.classList.add('is-visible');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
            els.toast.classList.remove('is-visible');
        }, 2200);
    }

    /* ---------- Spring-Smoothed 3D Card Tilt Physics ---------- */
    const activeTilts = new Set();
    let tiltRafId = null;

    function runTiltLoop() {
        let keepRunning = false;

        activeTilts.forEach((inst) => {
            if (!document.body.contains(inst.el)) {
                activeTilts.delete(inst);
                return;
            }
            const ease = inst.hovering ? 0.15 : 0.09;
            inst.rx += (inst.trx - inst.rx) * ease;
            inst.ry += (inst.try - inst.ry) * ease;
            inst.tz += (inst.ttz - inst.tz) * ease;
            inst.gx += (inst.tgx - inst.gx) * ease;
            inst.gy += (inst.tgy - inst.gy) * ease;
            inst.gOp += (inst.tgOp - inst.gOp) * ease;
            inst.sx += (inst.tsx - inst.sx) * ease;
            inst.sy += (inst.tsy - inst.sy) * ease;
            inst.sOp += (inst.tsOp - inst.sOp) * ease;

            inst.el.style.setProperty('--rx', `${inst.rx.toFixed(2)}deg`);
            inst.el.style.setProperty('--ry', `${inst.ry.toFixed(2)}deg`);
            inst.el.style.setProperty('--tz', `${inst.tz.toFixed(2)}px`);
            inst.el.style.setProperty('--gx', `${inst.gx.toFixed(1)}%`);
            inst.el.style.setProperty('--gy', `${inst.gy.toFixed(1)}%`);
            inst.el.style.setProperty('--g-opacity', inst.gOp.toFixed(3));
            inst.el.style.setProperty('--sx', `${inst.sx.toFixed(1)}px`);
            inst.el.style.setProperty('--sy', `${inst.sy.toFixed(1)}px`);
            inst.el.style.setProperty('--s-opacity', inst.sOp.toFixed(3));

            const done =
                !inst.hovering &&
                Math.abs(inst.rx) < 0.04 &&
                Math.abs(inst.ry) < 0.04 &&
                Math.abs(inst.tz) < 0.06 &&
                Math.abs(inst.gOp) < 0.008;

            if (done) {
                inst.el.style.setProperty('--rx', '0deg');
                inst.el.style.setProperty('--ry', '0deg');
                inst.el.style.setProperty('--tz', '0px');
                inst.el.style.setProperty('--g-opacity', '0');
                inst.el.style.setProperty('--sx', '0px');
                inst.el.style.setProperty('--sy', '14px');
                inst.el.style.setProperty('--s-opacity', '0.4');
                activeTilts.delete(inst);
            } else {
                keepRunning = true;
            }
        });

        tiltRafId = keepRunning ? window.requestAnimationFrame(runTiltLoop) : null;
    }

    function scheduleTilt(inst) {
        activeTilts.add(inst);
        if (tiltRafId === null) tiltRafId = window.requestAnimationFrame(runTiltLoop);
    }

    function bindTiltCards(root) {
        if (prefersReducedMotion || isCoarsePointer || !root) return;

        root.querySelectorAll('[data-tilt]').forEach((el) => {
            if (el.dataset.tiltBound === '1') return;
            el.dataset.tiltBound = '1';

            const maxTilt = Number(el.dataset.tiltMax) || 10;
            const isBack = el.classList.contains('mini-flip-back');

            const inst = {
                el,
                hovering: false,
                rx: 0, ry: 0, tz: 0,
                gx: 50, gy: 35, gOp: 0,
                sx: 0, sy: 14, sOp: 0.4,
                trx: 0, try: 0, ttz: 0,
                tgx: 50, tgy: 35, tgOp: 0,
                tsx: 0, tsy: 14, tsOp: 0.4,
            };

            el.addEventListener('pointerenter', () => {
                inst.hovering = true;
                el.classList.add('is-hovering');
                inst.ttz = 10;
                inst.tsOp = 0.68;
                scheduleTilt(inst);
            });

            el.addEventListener('pointermove', (e) => {
                const rect = el.getBoundingClientRect();
                if (!rect.width || !rect.height) return;

                const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

                inst.try = (isBack ? 0.5 - px : px - 0.5) * 2 * maxTilt;
                inst.trx = (0.5 - py) * 2 * maxTilt;
                inst.tgx = isBack ? (1 - px) * 100 : px * 100;
                inst.tgy = py * 100;
                inst.tgOp = 1;
                inst.tsx = (0.5 - px) * 20;
                inst.tsy = 18 + (0.5 - py) * 12;
                scheduleTilt(inst);
            });

            el.addEventListener('pointerleave', () => {
                inst.hovering = false;
                el.classList.remove('is-hovering');
                inst.trx = 0;
                inst.try = 0;
                inst.ttz = 0;
                inst.tgOp = 0;
                inst.tsx = 0;
                inst.tsy = 14;
                inst.tsOp = 0.4;
                scheduleTilt(inst);
            });
        });
    }

    /* ---------- View Template Builders ---------- */
    function buildHomeView() {
        return `
            <div class="home-grid">
                <div class="home-profile-slot">
                    <div class="mini-flip-card" id="homeProfileFlip">
                        <div class="mini-flip-face card-3d" data-tilt data-tilt-max="12">
                            <div class="card-3d-shadow" aria-hidden="true"></div>
                            <div class="card-3d-surface profile-surface">
                                <div class="card-3d-glare" aria-hidden="true"></div>
                                <div class="profile-media depth-1">
                                    <img src="profile2.jpg" alt="M. Haroon Nawaz" referrerpolicy="no-referrer" class="profile-photo" onerror="this.style.display='none'; this.parentElement.classList.add('img-fallback');">
                                    <div class="profile-scrim" aria-hidden="true"></div>
                                </div>
                                <div class="profile-overlay depth-3">
                                    <div class="profile-row-top">
                                        <span class="mono-meta">Profile Pass</span>
                                        <span class="mono-meta">01 / 01</span>
                                    </div>
                                    <h2 class="profile-name">M. Haroon Nawaz</h2>
                                    <p class="profile-role">Frontend Developer · React &amp; UI</p>
                                    <div class="profile-row-bottom">
                                        <span class="profile-loc">Kotla Arab Ali Khan, PK</span>
                                        <button type="button" class="inline-flip-btn" data-toggle-mini-flip>Flip Card</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="mini-flip-face mini-flip-back card-3d" data-tilt data-tilt-max="12">
                            <div class="card-3d-shadow" aria-hidden="true"></div>
                            <div class="card-3d-surface profile-back-surface">
                                <div class="card-3d-glare" aria-hidden="true"></div>
                                <div class="profile-row-top depth-2">
                                    <span class="mono-meta">Direct Contact</span>
                                    <button type="button" class="inline-flip-btn" data-toggle-mini-flip>Portrait</button>
                                </div>
                                <div class="depth-3">
                                    <span class="kv-label">Developer</span>
                                    <h3 class="profile-name" style="font-size:1.45rem;">M. Haroon Nawaz</h3>
                                </div>
                                <div class="back-details depth-2">
                                    <div>
                                        <span class="kv-label">Email</span>
                                        <button type="button" class="text-action" data-copy="roliaharoon2@gmail.com">roliaharoon2@gmail.com</button>
                                    </div>
                                    <div>
                                        <span class="kv-label">Phone</span>
                                        <button type="button" class="text-action tabular" data-copy="+92 300 9530640">+92 300 9530640</button>
                                    </div>
                                    <div>
                                        <span class="kv-label">Location</span>
                                        <span class="kv-value">Kotla Arab Ali Khan, Punjab, Pakistan</span>
                                    </div>
                                    <div>
                                        <span class="kv-label">Core Stack</span>
                                        <span class="kv-value">React · Tailwind CSS · JavaScript · Node.js</span>
                                    </div>
                                </div>
                                <div class="project-cta-row depth-3">
                                    <a href="mailto:roliaharoon2@gmail.com" class="btn-primary btn-sm">Email</a>
                                    <a href="https://github.com/haroon-90" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">GitHub</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card-3d" data-tilt data-tilt-max="7">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface home-hero-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <p class="hero-kicker depth-2">Portfolio Dashboard · Punjab, Pakistan</p>
                        <h1 class="hero-title depth-3">Designing responsive, tactile web interfaces.</h1>
                        <p class="hero-lead depth-2">
                            Hello! I'm a passionate web developer with a strong foundation in both design and code.
                            I specialize in creating intuitive, responsive websites and applications that deliver
                            smooth, memorable user experiences.
                        </p>
                        <div class="hero-actions depth-3">
                            <button type="button" class="btn-primary" data-nav="project" data-project-idx="0">View Projects</button>
                            <button type="button" class="btn-secondary" data-nav="skills">Skills</button>
                            <button type="button" class="btn-secondary" data-toggle-mini-flip>Flip Pass</button>
                        </div>
                    </div>
                </div>

                <div class="card-3d" data-tilt data-tilt-max="6">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface home-facts-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <div class="fact-cell depth-2">
                            <span class="fact-label">Shipped Projects</span>
                            <span class="fact-value tabular">07</span>
                        </div>
                        <div class="fact-cell depth-2">
                            <span class="fact-label">AI-Powered Apps</span>
                            <span class="fact-value tabular">03</span>
                        </div>
                        <div class="fact-cell depth-2">
                            <span class="fact-label">Technologies</span>
                            <span class="fact-value tabular">10</span>
                        </div>
                        <div class="fact-cell depth-2">
                            <span class="fact-label">Base Location</span>
                            <span class="fact-value">Punjab, PK</span>
                        </div>
                    </div>
                </div>

                <div class="home-bottom-row">
                    <div class="card-3d" data-tilt data-tilt-max="9">
                        <div class="card-3d-shadow" aria-hidden="true"></div>
                        <div class="card-3d-surface mini-contact-surface">
                            <div class="card-3d-glare" aria-hidden="true"></div>
                            <div class="depth-2">
                                <span class="kv-label">Email Address</span>
                                <p class="mini-contact-val">roliaharoon2@gmail.com</p>
                            </div>
                            <div class="mini-contact-actions depth-3">
                                <button type="button" class="text-action" data-copy="roliaharoon2@gmail.com">Copy Email</button>
                                <a href="mailto:roliaharoon2@gmail.com" class="text-action text-action-muted">Compose</a>
                            </div>
                        </div>
                    </div>

                    <div class="card-3d" data-tilt data-tilt-max="9">
                        <div class="card-3d-shadow" aria-hidden="true"></div>
                        <div class="card-3d-surface mini-contact-surface">
                            <div class="card-3d-glare" aria-hidden="true"></div>
                            <div class="depth-2">
                                <span class="kv-label">Phone Number</span>
                                <p class="mini-contact-val tabular">+92 300 9530640</p>
                            </div>
                            <div class="mini-contact-actions depth-3">
                                <button type="button" class="text-action" data-copy="+92 300 9530640">Copy Phone</button>
                                <a href="tel:+923009530640" class="text-action text-action-muted">Call Now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function buildProjectView(idx) {
        const p = PROJECTS[idx];
        const dots = PROJECTS.map(
            (proj, i) =>
                `<button type="button" class="proj-dot${i === idx ? ' is-active' : ''}" data-nav="project" data-project-idx="${i}" aria-label="View ${escapeHtml(proj.name)}">${pad(i + 1)}</button>`
        ).join('');

        return `
            <div class="project-view">
                <div class="card-3d" data-tilt data-tilt-max="8">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface project-media-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <div class="project-img-box depth-1" data-open-lightbox="${idx}" role="button" tabindex="0" aria-label="Expand screenshot of ${escapeHtml(p.title)}">
                            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" referrerpolicy="no-referrer" onerror="this.style.display='none'; this.parentElement.classList.add('img-fallback');">
                        </div>
                        <div class="project-media-bar depth-2">
                            <div class="project-dots" role="group" aria-label="Jump to project">
                                ${dots}
                            </div>
                            <button type="button" class="text-action" data-open-lightbox="${idx}">Expand</button>
                        </div>
                    </div>
                </div>

                <div class="card-3d" data-tilt data-tilt-max="8">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface project-info-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <div class="project-info-top depth-2">
                            <div class="project-meta-line">
                                <span class="mono-meta">${pad(idx + 1)} / ${pad(PROJECTS.length)}</span>
                                <span aria-hidden="true">·</span>
                                <span>${escapeHtml(p.category)}</span>
                            </div>
                            <h1 class="project-heading depth-3">${escapeHtml(p.title)}</h1>
                            <p class="project-desc">${escapeHtml(p.description)}</p>
                            <div class="project-stack">
                                <span class="kv-label">Technologies Used</span>
                                <p class="project-stack-line">${escapeHtml(p.tags.join(' · '))}</p>
                            </div>
                        </div>

                        <div class="project-info-bottom depth-3">
                            <div class="project-cta-row">
                                <a href="${escapeHtml(p.demoLink)}" target="_blank" rel="noopener noreferrer" class="btn-primary">Live Demo</a>
                                <a href="${escapeHtml(p.codeLink)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">Source Code</a>
                            </div>
                            <div class="project-pager-row">
                                <button type="button" class="pager-link" data-nav="project" data-project-idx="${(idx - 1 + PROJECTS.length) % PROJECTS.length}">Previous</button>
                                <button type="button" class="pager-link" data-nav="project" data-project-idx="${(idx + 1) % PROJECTS.length}">Next Project</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function buildSkillList(items) {
        return items
            .map(
                (item, i) => `
                <li class="skill-row">
                    <div class="skill-row-left">
                        <span class="skill-idx tabular">${pad(i + 1)}</span>
                        <span class="skill-name">${escapeHtml(item.name)}</span>
                    </div>
                    <span class="skill-note">${escapeHtml(item.note)}</span>
                </li>
            `
            )
            .join('');
    }

    function buildSkillsView() {
        return `
            <div class="skills-view">
                <article class="card-3d" data-tilt data-tilt-max="8">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface skill-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <div class="depth-2">
                            <span class="mono-meta">Discipline 01</span>
                            <h1 class="skill-heading">Frontend Skills</h1>
                            <p class="skill-sub">Building clean, responsive interfaces with modern JavaScript, React, and precision CSS.</p>
                        </div>
                        <ul class="skill-list depth-3">
                            ${buildSkillList(FRONTEND_SKILLS)}
                        </ul>
                    </div>
                </article>

                <article class="card-3d" data-tilt data-tilt-max="8">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface skill-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <div class="depth-2">
                            <span class="mono-meta">Discipline 02</span>
                            <h2 class="skill-heading">Backend Skills</h2>
                            <p class="skill-sub">Server-side foundations covering Node.js APIs, document databases, and core programming.</p>
                        </div>
                        <ul class="skill-list depth-3">
                            ${buildSkillList(BACKEND_SKILLS)}
                        </ul>
                    </div>
                </article>
            </div>
        `;
    }

    function buildAboutView() {
        return `
            <div class="about-view">
                <div class="card-3d" data-tilt data-tilt-max="10">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface about-photo-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <div class="about-img-wrap depth-1">
                            <img src="profile2.jpg" alt="Portrait of M. Haroon Nawaz" referrerpolicy="no-referrer" onerror="this.style.display='none'; this.parentElement.classList.add('img-fallback');">
                        </div>
                        <div class="about-caption depth-2">
                            <span>M. Haroon Nawaz</span>
                            <span class="tabular">PK</span>
                        </div>
                    </div>
                </div>

                <div class="card-3d" data-tilt data-tilt-max="7">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface about-copy-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <span class="mono-meta depth-2">About Me</span>
                        <h1 class="about-title depth-3">Design sense paired with clean engineering.</h1>
                        <p class="about-prose depth-2">
                            Hello! I'm a passionate web developer with a strong foundation in both design and code.
                            I specialize in creating intuitive, responsive websites and applications that provide
                            exceptional user experiences. With expertise in React, Tailwind CSS, and modern JavaScript,
                            I bring creativity and technical precision to every project. I love collaborating with
                            teams to build products that solve real-world problems.
                        </p>
                        <dl class="about-meta-grid depth-2">
                            <div>
                                <dt class="kv-label">Name</dt>
                                <dd class="kv-value">M. Haroon Nawaz</dd>
                            </div>
                            <div>
                                <dt class="kv-label">Role</dt>
                                <dd class="kv-value">Frontend Developer</dd>
                            </div>
                            <div>
                                <dt class="kv-label">Location</dt>
                                <dd class="kv-value">Kotla Arab Ali Khan, Punjab, Pakistan</dd>
                            </div>
                            <div>
                                <dt class="kv-label">Shipped Work</dt>
                                <dd class="kv-value tabular">07 Web &amp; AI Projects</dd>
                            </div>
                        </dl>
                        <div class="hero-actions depth-3">
                            <button type="button" class="btn-primary" data-nav="project" data-project-idx="0">Browse Projects</button>
                            <button type="button" class="btn-secondary" data-nav="contact">Get in Touch</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function buildContactView() {
        return `
            <div class="contact-view">
                <div class="contact-top-grid">
                    <article class="card-3d" data-tilt data-tilt-max="10">
                        <div class="card-3d-shadow" aria-hidden="true"></div>
                        <div class="card-3d-surface contact-card-surface">
                            <div class="card-3d-glare" aria-hidden="true"></div>
                            <div class="depth-2">
                                <span class="kv-label">Direct Email</span>
                                <h2 class="contact-val">roliaharoon2@gmail.com</h2>
                            </div>
                            <div class="mini-contact-actions depth-3">
                                <a href="mailto:roliaharoon2@gmail.com" class="text-action">Compose</a>
                                <button type="button" class="text-action text-action-muted" data-copy="roliaharoon2@gmail.com">Copy Email</button>
                            </div>
                        </div>
                    </article>

                    <article class="card-3d" data-tilt data-tilt-max="10">
                        <div class="card-3d-shadow" aria-hidden="true"></div>
                        <div class="card-3d-surface contact-card-surface">
                            <div class="card-3d-glare" aria-hidden="true"></div>
                            <div class="depth-2">
                                <span class="kv-label">Phone Number</span>
                                <h2 class="contact-val tabular">+92 300 9530640</h2>
                            </div>
                            <div class="mini-contact-actions depth-3">
                                <a href="tel:+923009530640" class="text-action">Call Now</a>
                                <button type="button" class="text-action text-action-muted" data-copy="+92 300 9530640">Copy Number</button>
                            </div>
                        </div>
                    </article>

                    <article class="card-3d" data-tilt data-tilt-max="10">
                        <div class="card-3d-shadow" aria-hidden="true"></div>
                        <div class="card-3d-surface contact-card-surface">
                            <div class="card-3d-glare" aria-hidden="true"></div>
                            <div class="depth-2">
                                <span class="kv-label">Location &amp; GitHub</span>
                                <h2 class="contact-val">Punjab, Pakistan</h2>
                            </div>
                            <div class="mini-contact-actions depth-3">
                                <a href="https://github.com/haroon-90" target="_blank" rel="noopener noreferrer" class="text-action">GitHub Profile</a>
                            </div>
                        </div>
                    </article>
                </div>

                <article class="card-3d" data-tilt data-tilt-max="5">
                    <div class="card-3d-shadow" aria-hidden="true"></div>
                    <div class="card-3d-surface contact-form-surface">
                        <div class="card-3d-glare" aria-hidden="true"></div>
                        <h1 class="form-heading depth-2">Send a quick message</h1>
                        <form class="contact-form depth-3" id="contactForm">
                            <div class="field">
                                <label for="msgName">Your Name</label>
                                <input type="text" id="msgName" name="name" placeholder="Enter your name" required>
                            </div>
                            <div class="field">
                                <label for="msgEmail">Your Email</label>
                                <input type="email" id="msgEmail" name="email" placeholder="you@example.com" required>
                            </div>
                            <div class="field field-full">
                                <label for="msgBody">Message</label>
                                <textarea id="msgBody" name="message" placeholder="Write your message here..." required></textarea>
                            </div>
                            <div class="form-footer">
                                <span class="form-note">Opens your default email client addressed to roliaharoon2@gmail.com</span>
                                <button type="submit" class="btn-primary">Open Email Draft</button>
                            </div>
                        </form>
                    </div>
                </article>
            </div>
        `;
    }

    function getViewHtml(view, projectIdx) {
        if (view === 'home') return buildHomeView();
        if (view === 'skills') return buildSkillsView();
        if (view === 'about') return buildAboutView();
        if (view === 'contact') return buildContactView();
        return buildProjectView(projectIdx);
    }

    /* ---------- Wire Per-View Interactive Controls ---------- */
    function wireFaceControls(faceEl) {
        bindTiltCards(faceEl);

        faceEl.querySelectorAll('[data-toggle-mini-flip]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const flipCard = faceEl.querySelector('#homeProfileFlip');
                if (flipCard) flipCard.classList.toggle('is-flipped');
            });
        });

        faceEl.querySelectorAll('[data-open-lightbox]').forEach((el) => {
            const open = () => openLightbox(Number(el.dataset.openLightbox));
            el.addEventListener('click', open);
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open();
                }
            });
        });

        const form = faceEl.querySelector('#contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = form.msgName.value.trim();
                const email = form.msgEmail.value.trim();
                const message = form.msgBody.value.trim();
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
                window.location.href = `mailto:roliaharoon2@gmail.com?subject=${subject}&body=${body}`;
                showToast('Opening email draft...');
            });
        }
    }

    /* ---------- Double-Buffered 3D Stage Flip Navigation ---------- */
    function updateChrome() {
        const isProject = state.view === 'project';
        const currentProj = PROJECTS[state.projectIdx];

        if (els.crumbCurrent) {
            if (isProject) {
                els.crumbCurrent.textContent = `Projects / ${currentProj.name}`;
            } else {
                els.crumbCurrent.textContent = state.view.charAt(0).toUpperCase() + state.view.slice(1);
            }
        }

        if (els.footerPos) {
            if (isProject) {
                els.footerPos.textContent = `${pad(state.projectIdx + 1)} / ${pad(PROJECTS.length)}`;
            } else {
                const sIdx = SECTION_ORDER.indexOf(state.view);
                els.footerPos.textContent = `${pad(sIdx + 1)} / ${pad(SECTION_ORDER.length)}`;
            }
        }

        document.querySelectorAll('[data-nav]').forEach((btn) => {
            if (btn.classList.contains('brand-mark') || btn.classList.contains('btn-primary') || btn.classList.contains('btn-secondary') || btn.classList.contains('proj-dot') || btn.classList.contains('pager-link')) {
                return;
            }
            const target = btn.dataset.nav;
            let active = false;
            if (target === 'project') {
                if (btn.closest('#sidebarProjects')) {
                    active = isProject && Number(btn.dataset.projectIdx) === state.projectIdx;
                } else {
                    active = isProject;
                }
            } else {
                active = state.view === target;
            }
            btn.classList.toggle('is-active', active);
        });
    }

    function finalizeFlip(incomingFace, outgoingFace, nextKey) {
        els.flipper.classList.remove('flip-forward', 'flip-backward');
        els.flipper.style.transform = 'rotateY(0deg)';

        // Reset roles invisibly so active face always sits cleanly at 0deg
        incomingFace.style.transform = 'rotateY(0deg)';
        incomingFace.setAttribute('aria-hidden', 'false');
        incomingFace.classList.add('is-active');

        outgoingFace.style.transform = 'rotateY(180deg)';
        outgoingFace.setAttribute('aria-hidden', 'true');
        outgoingFace.classList.remove('is-active');
        outgoingFace.innerHTML = '';

        state.activeFaceKey = nextKey;
        state.flipping = false;
        window.clearTimeout(state.flipTimer);
        state.flipTimer = null;
    }

    function navigate(nextView, nextProjectIdx = 0) {
        if (nextView === 'project') {
            nextProjectIdx = (nextProjectIdx + PROJECTS.length) % PROJECTS.length;
        }
        if (nextView === state.view && (nextView !== 'project' || nextProjectIdx === state.projectIdx)) {
            closeSidebar();
            return;
        }

        const prevOrder = viewOrderKey(state.view, state.projectIdx);
        const nextOrder = viewOrderKey(nextView, nextProjectIdx);
        const direction = nextOrder >= prevOrder ? 'flip-forward' : 'flip-backward';

        // If already mid-flip, finish prior flip immediately
        if (state.flipping) {
            const currOut = state.activeFaceKey === 'a' ? els.faceA : els.faceB;
            const currIn = state.activeFaceKey === 'a' ? els.faceB : els.faceA;
            finalizeFlip(currIn, currOut, state.activeFaceKey === 'a' ? 'b' : 'a');
        }

        state.view = nextView;
        if (nextView === 'project') state.projectIdx = nextProjectIdx;
        updateChrome();
        closeSidebar();

        const outgoingFace = state.activeFaceKey === 'a' ? els.faceA : els.faceB;
        const incomingFace = state.activeFaceKey === 'a' ? els.faceB : els.faceA;
        const nextKey = state.activeFaceKey === 'a' ? 'b' : 'a';

        incomingFace.innerHTML = getViewHtml(state.view, state.projectIdx);
        incomingFace.scrollTop = 0;
        wireFaceControls(incomingFace);

        if (prefersReducedMotion) {
            finalizeFlip(incomingFace, outgoingFace, nextKey);
            return;
        }

        // Prepare face transforms for crisp 180-degree swing
        outgoingFace.style.transform = 'rotateY(0deg)';
        incomingFace.style.transform = 'rotateY(180deg)';
        incomingFace.setAttribute('aria-hidden', 'false');

        // Force reflow so animation restarts smoothly every click
        void els.flipper.offsetWidth;

        state.flipping = true;
        els.flipper.classList.add(direction);

        state.flipTimer = window.setTimeout(() => {
            finalizeFlip(incomingFace, outgoingFace, nextKey);
        }, 700);
    }

    function stepFooterView(delta) {
        if (state.view === 'project') {
            navigate('project', state.projectIdx + delta);
        } else {
            const idx = SECTION_ORDER.indexOf(state.view);
            const next = SECTION_ORDER[(idx + delta + SECTION_ORDER.length) % SECTION_ORDER.length];
            navigate(next);
        }
    }

    /* ---------- Sidebar & Mobile Drawer ---------- */
    function renderSidebarProjects() {
        if (!els.sidebarProjects) return;
        els.sidebarProjects.innerHTML = PROJECTS.map(
            (p, idx) => `
                <button type="button" class="sidebar-item" data-nav="project" data-project-idx="${idx}">
                    <span class="sidebar-item-title">${escapeHtml(p.name)}</span>
                    <span class="sidebar-item-idx tabular">${pad(idx + 1)}</span>
                </button>
            `
        ).join('');
    }

    function closeSidebar() {
        if (!els.sidebar) return;
        els.sidebar.classList.remove('is-open');
        els.sidebarScrim.classList.remove('is-open');
        if (els.menuToggle) els.menuToggle.setAttribute('aria-expanded', 'false');
    }

    function openSidebar() {
        if (!els.sidebar) return;
        els.sidebar.classList.add('is-open');
        els.sidebarScrim.classList.add('is-open');
        if (els.menuToggle) els.menuToggle.setAttribute('aria-expanded', 'true');
    }

    /* ---------- Themes ---------- */
    function applyTheme(name, persist = true) {
        const next = VALID_THEMES.has(name) ? name : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        els.themeBtns.forEach((btn) => {
            const active = btn.dataset.themeValue === next;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
        if (persist) {
            try {
                window.localStorage.setItem('haroon-portfolio-theme', next);
            } catch {
                // Storage unavailable
            }
        }
    }

    /* ---------- Lightbox ---------- */
    function openLightbox(idx) {
        const p = PROJECTS[idx];
        if (!p || !els.lightbox) return;
        els.lightboxTitle.textContent = p.title;
        els.lightboxImg.src = p.image;
        els.lightboxImg.alt = p.title;
        els.lightbox.classList.add('is-open');
        els.lightbox.setAttribute('aria-hidden', 'false');
        els.lightboxClose.focus();
    }

    function closeLightbox() {
        if (!els.lightbox) return;
        els.lightbox.classList.remove('is-open');
        els.lightbox.setAttribute('aria-hidden', 'true');
    }

    /* ---------- Global Delegated Events ---------- */
    function bindGlobalEvents() {
        document.addEventListener('click', async (e) => {
            const navBtn = e.target.closest('[data-nav]');
            if (navBtn) {
                const target = navBtn.dataset.nav;
                const pIdx = navBtn.dataset.projectIdx ? Number(navBtn.dataset.projectIdx) : 0;
                navigate(target, pIdx);
                return;
            }

            const copyBtn = e.target.closest('[data-copy]');
            if (copyBtn) {
                const val = copyBtn.getAttribute('data-copy');
                try {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        await navigator.clipboard.writeText(val);
                    } else {
                        const ta = document.createElement('textarea');
                        ta.value = val;
                        ta.setAttribute('readonly', '');
                        ta.style.position = 'fixed';
                        ta.style.opacity = '0';
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand('copy');
                        document.body.removeChild(ta);
                    }
                    showToast(`Copied: ${val}`);
                } catch {
                    showToast('Copy failed — please select manually');
                }
            }
        });

        els.themeBtns.forEach((btn) => {
            btn.addEventListener('click', () => applyTheme(btn.dataset.themeValue));
        });

        if (els.prevViewBtn) els.prevViewBtn.addEventListener('click', () => stepFooterView(-1));
        if (els.nextViewBtn) els.nextViewBtn.addEventListener('click', () => stepFooterView(1));

        if (els.menuToggle) els.menuToggle.addEventListener('click', openSidebar);
        if (els.sidebarClose) els.sidebarClose.addEventListener('click', closeSidebar);
        if (els.sidebarScrim) els.sidebarScrim.addEventListener('click', closeSidebar);

        if (els.lightboxClose) els.lightboxClose.addEventListener('click', closeLightbox);
        if (els.lightbox) {
            els.lightbox.addEventListener('click', (e) => {
                if (e.target === els.lightbox) closeLightbox();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
                closeSidebar();
                return;
            }
            const inInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
            if (inInput || els.lightbox.classList.contains('is-open')) return;

            if (e.key === 'ArrowRight') {
                stepFooterView(1);
            } else if (e.key === 'ArrowLeft') {
                stepFooterView(-1);
            }
        });
    }

    /* ---------- Boot ---------- */
    function init() {
        let savedTheme = 'dark';
        try {
            savedTheme = window.localStorage.getItem('haroon-portfolio-theme') || 'dark';
        } catch {
            savedTheme = 'dark';
        }
        applyTheme(savedTheme, false);
        renderSidebarProjects();

        // Mount initial Home view immediately on Face A
        els.faceA.innerHTML = buildHomeView();
        wireFaceControls(els.faceA);
        updateChrome();
        bindGlobalEvents();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
