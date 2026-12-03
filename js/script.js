const CONTACT_CONFIG = {
    recipientEmail: '',
    linkedinUrl: 'https://www.linkedin.com/in/andres-gonzalez444/',
    portfolioUrl: 'https://andresgonzalezdev.me'
};

const PROYECTOS = [
    {
        id: 'bugareport',
        titulo: 'BugaReport',
        categoria: 'App Móvil & Web · Cívica',
        featured: true,
        resumen: 'Plataforma de reporte ciudadano georreferenciado para Guadalajara de Buga con evidencia fotográfica, cuadrantes territoriales y panel web administrativo.',
        detalle: 'Plataforma cívica conceptualizada, diseñada y desarrollada de extremo a extremo para reportar incidencias en malla vial, alumbrado y servicios públicos. Incluye captura móvil Android con fotos y metadatos, ubicación en mapa por cuadrantes, borradores offline sincronizables, seguimiento de estados en tiempo real y panel administrativo de clasificación.',
        imagenes: [
            { src: 'images/bugareport-1.png', alt: 'Vista principal y vista móvil de la plataforma BugaReport' },
            { src: 'images/bugareport-2.png', alt: 'Flujo ciudadano de reporte georreferenciado en BugaReport' }
        ],
        techs: ['Android APK', 'Georreferenciación', 'HTML5', 'CSS3', 'JavaScript'],
        link: 'https://bugareport.netlify.app/'
    },
    {
        id: 'don-karlos',
        titulo: 'Don Karlos - Software',
        categoria: 'Gestión · Desktop & POS',
        resumen: 'Software con panel de administración, inicio por credenciales, base de datos relacional y analíticas operativas en tiempo real.',
        detalle: 'Sistema integral construido en Java para administración de restaurante y toma de pedidos por mesa. Incluye autenticación diferenciada por roles (administrador y mesero), control de menú y mesas, persistencia relacional y generación de reportes operativos.',
        imagenes: [
            { src: 'images/donkarlos-3.png', alt: 'Módulo de mesero y toma de pedidos de Don Karlos Software' },
            { src: 'images/donkarlos-2.png', alt: 'Pantalla de inicio de sesión por credenciales en Don Karlos Software' },
            { src: 'images/donkarlos-1.png', alt: 'Arquitectura de controladores y vistas Java de Don Karlos Software' }
        ],
        techs: ['Java', 'MySQL', 'Swing UI', 'JFreeChart']
    },
    {
        id: 'consultex',
        titulo: 'Consultex',
        categoria: 'Web · Cliente-Servidor',
        resumen: 'Aplicación web con interacción cliente-servidor, base de datos integrada, autenticación de usuarios y análisis de datos en tiempo real.',
        detalle: 'Plataforma web con arquitectura cliente-servidor desarrollada sobre tecnología Java Web (JSP) y frontend estructurado. Gestiona registro e inicio de sesión seguro, control de sesiones y consulta centralizada de información en base de datos.',
        imagenes: [
            { src: 'images/consultex-2.png', alt: 'Interfaz de autenticación de usuarios de Consultex' },
            { src: 'images/consultex-1.png', alt: 'Código de vista JSP e integración de formularios en Consultex' }
        ],
        techs: ['HTML5', 'CSS3', 'JavaScript', 'Java Web (JSP)', 'SQL']
    }
];

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    container.innerHTML = '';

    PROYECTOS.forEach((project) => {
        const card = document.createElement('article');
        card.className = project.featured ? 'project-card project-card-featured' : 'project-card';

        const cover = project.imagenes[0];
        const techTags = project.techs
            .map((tech) => `<li class="tech-chip" translate="no">${tech}</li>`)
            .join('');

        const externalLinkMarkup = project.link
            ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="btn btn-dark">
                    <span>Visitar sitio</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>
                </a>`
            : '';

        card.innerHTML = `
            <div class="project-thumb-wrap">
                <img src="${cover.src}" alt="${cover.alt}" class="project-thumb" loading="lazy">
            </div>
            <div class="project-body">
                <div class="project-meta-row">
                    <span class="pastel-tag">${project.categoria}</span>
                    <span class="project-count">${project.imagenes.length} capturas</span>
                </div>
                <h3 class="project-title">${project.titulo}</h3>
                <p class="project-desc">${project.resumen}</p>
                <ul class="project-techs" aria-label="Tecnologías de ${project.titulo}">
                    ${techTags}
                </ul>
                <div class="project-footer">
                    ${externalLinkMarkup}
                    <button type="button" class="btn btn-outline-dark project-open-btn" data-project-id="${project.id}">
                        <span>Ver caso y capturas</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9M8.5 4l4 4-4 4"/></svg>
                    </button>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function initProjectDialog() {
    const dialog = document.getElementById('projectDialog');
    const dialogTitle = document.getElementById('dialogTitle');
    const dialogCategory = document.getElementById('dialogCategory');
    const dialogBody = document.getElementById('dialogBody');
    const dialogClose = document.getElementById('dialogClose');
    const container = document.getElementById('projects-container');

    if (!dialog || !dialogTitle || !dialogCategory || !dialogBody || !dialogClose || !container) return;

    let currentProject = null;
    let currentSlide = 0;
    let lastTrigger = null;

    function updateSlide(index) {
        if (!currentProject) return;
        const total = currentProject.imagenes.length;
        currentSlide = (index + total) % total;

        const img = dialogBody.querySelector('#dialogMainImg');
        const counter = dialogBody.querySelector('#dialogCounter');
        const thumbs = dialogBody.querySelectorAll('.dialog-thumb-btn');
        const activeAsset = currentProject.imagenes[currentSlide];

        if (img) {
            img.src = activeAsset.src;
            img.alt = activeAsset.alt;
        }
        if (counter) {
            counter.textContent = `${currentSlide + 1} / ${total}`;
        }
        thumbs.forEach((btn, idx) => {
            btn.setAttribute('aria-current', idx === currentSlide ? 'true' : 'false');
        });
    }

    function openProject(projectId, triggerEl) {
        const project = PROYECTOS.find((item) => item.id === projectId);
        if (!project) return;

        currentProject = project;
        currentSlide = 0;
        lastTrigger = triggerEl;

        dialogCategory.textContent = project.categoria;
        dialogTitle.textContent = project.titulo;

        const thumbsMarkup = project.imagenes
            .map((asset, idx) => `
                <button type="button" class="dialog-thumb-btn" data-slide-index="${idx}" aria-current="${idx === 0 ? 'true' : 'false'}" aria-label="Ver captura ${idx + 1} de ${project.imagenes.length}">
                    <img src="${asset.src}" alt="">
                </button>
            `)
            .join('');

        const techsMarkup = project.techs
            .map((tech) => `<li class="tech-chip" translate="no">${tech}</li>`)
            .join('');

        const externalDialogAction = project.link
            ? `<div class="dialog-actions">
                    <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="btn btn-dark">
                        <span>Visitar ${project.titulo}</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>
                    </a>
                </div>`
            : '';

        dialogBody.innerHTML = `
            <div class="dialog-viewer">
                <div class="dialog-stage">
                    <img id="dialogMainImg" src="${project.imagenes[0].src}" alt="${project.imagenes[0].alt}">
                </div>
                <div class="dialog-controls">
                    <span class="dialog-counter" id="dialogCounter">1 / ${project.imagenes.length}</span>
                    <div class="dialog-nav-btns">
                        <button type="button" class="dialog-nav-btn" id="slidePrev" aria-label="Captura anterior">Anterior</button>
                        <button type="button" class="dialog-nav-btn" id="slideNext" aria-label="Siguiente captura">Siguiente</button>
                    </div>
                </div>
            </div>

            <div class="dialog-thumbs" role="group" aria-label="Miniaturas del proyecto">
                ${thumbsMarkup}
            </div>

            <div class="dialog-summary">
                <div>
                    <h3 class="dialog-specs-title">Alcance técnico</h3>
                    <p class="dialog-description">${project.detalle}</p>
                </div>
                <div>
                    <h3 class="dialog-specs-title">Stack utilizado</h3>
                    <ul class="dialog-tech-list">
                        ${techsMarkup}
                    </ul>
                </div>
            </div>
            ${externalDialogAction}
        `;

        dialogBody.querySelector('#slidePrev').addEventListener('click', () => updateSlide(currentSlide - 1));
        dialogBody.querySelector('#slideNext').addEventListener('click', () => updateSlide(currentSlide + 1));
        dialogBody.querySelectorAll('.dialog-thumb-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-slide-index'));
                updateSlide(idx);
            });
        });

        dialog.showModal();
        dialogClose.focus();
    }

    container.addEventListener('click', (event) => {
        const trigger = event.target.closest('.project-open-btn');
        if (!trigger) return;
        openProject(trigger.getAttribute('data-project-id'), trigger);
    });

    dialogClose.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            updateSlide(currentSlide - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            updateSlide(currentSlide + 1);
        }
    });

    dialog.addEventListener('close', () => {
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    });
}

function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    const toggleBtn = document.getElementById('videoToggle');
    const toggleIcon = document.getElementById('videoToggleIcon');
    const toggleText = document.getElementById('videoToggleText');

    if (!video || !toggleBtn || !toggleIcon || !toggleText) return;

    const PAUSE_ICON = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="0.75"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="0.75"/></svg>';
    const PLAY_ICON = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9-5.5-9-5.5Z"/></svg>';

    function syncButton(isPaused) {
        toggleBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', isPaused ? 'Reproducir video de fondo' : 'Pausar video de fondo');
        toggleIcon.innerHTML = isPaused ? PLAY_ICON : PAUSE_ICON;
        toggleText.textContent = isPaused ? 'Reproducir video' : 'Pausar video';
    }

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    video.addEventListener('playing', () => syncButton(false));
    video.addEventListener('pause', () => syncButton(true));

    syncButton(false);
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => {
            syncButton(video.paused);
        });
    }

    toggleBtn.addEventListener('click', () => {
        if (video.paused) {
            video.play().then(() => syncButton(false)).catch(() => syncButton(true));
        } else {
            video.pause();
            syncButton(true);
        }
    });
}

function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileNav');
    if (!toggle || !drawer) return;

    const links = drawer.querySelectorAll('a');

    function setOpen(open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        drawer.hidden = !open;
        document.body.style.overflow = open ? 'hidden' : '';
    }

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setOpen(!isOpen);
    });

    links.forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !drawer.hidden) {
            setOpen(false);
            toggle.focus();
        }
    });
}

function initActiveNavigation() {
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
                const target = link.getAttribute('href').slice(1);
                link.classList.toggle('active', target === id);
            });
        });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach((section) => observer.observe(section));
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const typeSelect = document.getElementById('contact-type');
    const messageInput = document.getElementById('contact-message');
    const statusBox = document.getElementById('formStatus');

    const errorMap = {
        name: document.getElementById('error-name'),
        email: document.getElementById('error-email'),
        message: document.getElementById('error-message')
    };

    function setError(input, key, msg) {
        if (msg) {
            input.setAttribute('aria-invalid', 'true');
            input.setAttribute('aria-describedby', `error-${key}`);
        } else {
            input.removeAttribute('aria-invalid');
            input.removeAttribute('aria-describedby');
        }
        errorMap[key].textContent = msg;
    }

    [nameInput, emailInput, messageInput].forEach((field) => {
        field.addEventListener('input', () => {
            const key = field.name;
            if (field.getAttribute('aria-invalid') === 'true') {
                setError(field, key, '');
            }
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const type = typeSelect.value;
        const message = messageInput.value.trim();

        let firstInvalid = null;

        if (name.length < 2) {
            setError(nameInput, 'name', 'Escribe tu nombre completo para dirigir la respuesta.');
            firstInvalid = firstInvalid || nameInput;
        } else {
            setError(nameInput, 'name', '');
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setError(emailInput, 'email', 'Ingresa un correo electrónico válido, por ejemplo nombre@empresa.com.');
            firstInvalid = firstInvalid || emailInput;
        } else {
            setError(emailInput, 'email', '');
        }

        if (message.length < 10) {
            setError(messageInput, 'message', 'Describe brevemente tu proyecto en al menos 10 caracteres.');
            firstInvalid = firstInvalid || messageInput;
        } else {
            setError(messageInput, 'message', '');
        }

        if (firstInvalid) {
            firstInvalid.focus();
            return;
        }

        const summaryText = `Solicitud CodePulse\nNombre: ${name}\nCorreo: ${email}\nSolución: ${type}\nDetalles: ${message}`;
        const mailSubject = encodeURIComponent(`Propuesta CodePulse: ${type}`);
        const mailBody = encodeURIComponent(summaryText);
        const emailButton = CONTACT_CONFIG.recipientEmail
            ? `<a href="mailto:${CONTACT_CONFIG.recipientEmail}?subject=${mailSubject}&body=${mailBody}" class="btn btn-outline-dark">Enviar por correo</a>`
            : '';

        statusBox.hidden = false;
        statusBox.innerHTML = `
            <p class="form-status-title">Resumen preparado para enviar</p>
            <p>Tu solicitud está lista. Puedes copiar el texto para enviarlo directamente a Robinson Andres Gonzalez Quintero.</p>
            <div class="form-status-actions">
                <button type="button" class="btn btn-dark" id="copySummaryBtn">Copiar resumen</button>
                ${emailButton}
                <a href="${CONTACT_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">Abrir LinkedIn</a>
                <a href="${CONTACT_CONFIG.portfolioUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">Abrir andresgonzalezdev.me</a>
            </div>
        `;

        const copyBtn = document.getElementById('copySummaryBtn');
        copyBtn.addEventListener('click', () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(summaryText).then(() => {
                    copyBtn.textContent = 'Resumen copiado';
                }).catch(() => {
                    copyBtn.textContent = 'No se pudo copiar';
                });
            }
        });
    });
}

function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const themeMeta = document.getElementById('themeColorMeta');
    if (!toggle) return;

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        document.documentElement.classList.add('theme-switching');
        document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
        toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        toggle.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
        if (themeMeta) {
            themeMeta.setAttribute('content', isDark ? '#0B0D10' : '#FFFFFF');
        }
        try {
            localStorage.setItem('codepulse-theme', isDark ? 'dark' : 'light');
        } catch (e) {}

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.documentElement.classList.remove('theme-switching');
            });
        });
    }

    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', current === 'dark' ? 'true' : 'false');
    toggle.setAttribute('aria-label', current === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');

    toggle.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });
}

function initBidirectionalScrollReveal() {
    if (typeof IntersectionObserver === 'undefined') return;

    const groups = [
        { selector: '.split-aside', stagger: 0 },
        { selector: '.ledger-row', stagger: 60 },
        { selector: '.section-header-row', stagger: 0 },
        { selector: '.project-card', stagger: 70 },
        { selector: '.founder-media', stagger: 0 },
        { selector: '.founder-details', stagger: 70 },
        { selector: '.contact-info', stagger: 0 },
        { selector: '.contact-panel', stagger: 70 }
    ];

    const targets = [];

    groups.forEach(({ selector, stagger }) => {
        document.querySelectorAll(selector).forEach((el, idx) => {
            el.classList.add('scroll-reveal');
            el.style.setProperty('--reveal-delay', `${Math.min(idx, 3) * stagger}ms`);
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            if (rect.top < vh * 0.92 && rect.bottom > 0) {
                el.setAttribute('data-reveal', 'visible');
            } else if (rect.bottom <= 0) {
                el.setAttribute('data-reveal', 'above');
            } else {
                el.setAttribute('data-reveal', 'below');
            }
            targets.push(el);
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const el = entry.target;
            if (entry.isIntersecting) {
                el.setAttribute('data-reveal', 'visible');
            } else {
                const rect = entry.boundingClientRect;
                if (rect.top < 0) {
                    el.setAttribute('data-reveal', 'above');
                } else {
                    el.setAttribute('data-reveal', 'below');
                }
            }
        });
    }, {
        threshold: 0.02,
        rootMargin: '0px 0px -20px 0px'
    });

    targets.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    initThemeToggle();
    renderProjects();
    initProjectDialog();
    initHeroVideo();
    initMobileMenu();
    initActiveNavigation();
    initContactForm();
    initBidirectionalScrollReveal();
});
