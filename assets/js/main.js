/* =========================================================
   ASAD ABBAS — PORTFOLIO CORE JAVASCRIPT
   Theme Switcher, Project Filtering, Case Study Modal,
   Command Palette, Formspree Integration, Stat Fallbacks
   ========================================================= */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme Switcher (Dark / Light) ---------- */
  const THEME_STORAGE_KEY = 'asad_portfolio_theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        if (theme === 'light') {
          icon.className = 'bi bi-moon-stars';
          toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
        } else {
          icon.className = 'bi bi-sun';
          toggleBtn.setAttribute('aria-label', 'Switch to light theme');
        }
      }
    }
  }

  function initTheme() {
    const currentTheme = getPreferredTheme();
    applyTheme(currentTheme);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const active = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = active === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_STORAGE_KEY, next);
        applyTheme(next);
      });
    }

    // React to system preference changes if no manual override
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(e.matches ? 'light' : 'dark');
      }
    });
  }

  /* ---------- Loading Screen ---------- */
  function initLoadingScreen() {
    const screen = document.getElementById('loading-screen');
    const bar = document.getElementById('loader-progress');
    if (!screen || !bar) return;

    let progress = 0;
    let finished = false;
    let timer = null;

    const tick = () => {
      if (finished) return;
      progress = Math.min(progress + Math.random() * 20 + 8, 92);
      bar.style.width = progress + '%';
      timer = setTimeout(tick, 100);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      bar.style.width = '100%';
      setTimeout(() => {
        screen.classList.add('is-hidden');
        screen.setAttribute('aria-hidden', 'true');
      }, prefersReducedMotion ? 0 : 250);
    };

    tick();
    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }
    setTimeout(finish, 1800);
  }

  /* ---------- Navbar: Solid on Scroll + Mobile Toggle ---------- */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (!navbar) return;

    const onScroll = () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('is-open');
        toggle.classList.toggle('is-active', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      const closeMenu = () => {
        links.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      };

      links.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && links.classList.contains('is-open')) {
          closeMenu();
          toggle.focus();
        }
      });
      document.addEventListener('click', (e) => {
        if (links.classList.contains('is-open') && !links.contains(e.target) && !toggle.contains(e.target)) {
          closeMenu();
        }
      });
    }
  }

  /* ---------- Scrollspy: Active Nav Link Highlight ---------- */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
    if (!navLinks.length) return;

    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Back to Top ---------- */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Footer Year ---------- */
  function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Copy Email ---------- */
  function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const text = document.getElementById('email-copy-text');
    const status = document.getElementById('copy-status');
    if (!btn || !text) return;

    const say = (message) => {
      if (!status) return;
      status.textContent = message;
      setTimeout(() => { status.textContent = ''; }, 3000);
    };

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text.textContent.trim());
        const icon = btn.querySelector('i');
        icon.className = 'bi bi-check-lg';
        btn.style.borderColor = 'var(--success)';
        setTimeout(() => {
          icon.className = 'bi bi-clipboard';
          btn.style.borderColor = '';
        }, 1800);
        say('Email address copied to clipboard.');
      } catch (err) {
        say('Copying failed. Please use your mail client.');
      }
    });
  }

  /* ---------- Contact Form (Formspree) ---------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        status.textContent = 'Please complete all required fields before submitting.';
        status.style.color = 'var(--warning)';
        form.reportValidity();
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = 'Sending Message...';

      status.textContent = 'Sending your message...';
      status.style.color = 'var(--text-muted)';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          status.textContent = '✓ Thank you! Your message has been sent successfully. I will get back to you shortly.';
          status.style.color = 'var(--success)';
          form.reset();
        } else {
          const data = await response.json();
          if (data.errors) {
            status.textContent = data.errors.map((error) => error.message).join(', ');
          } else {
            status.textContent = 'Something went wrong. Please reach out via asadse2006@gmail.com.';
          }
          status.style.color = 'var(--warning)';
        }
      } catch (error) {
        status.textContent = 'Network error. Please email me directly at asadse2006@gmail.com.';
        status.style.color = 'var(--warning)';
      }

      submitButton.disabled = false;
      submitButton.textContent = originalText;
    });
  }

  /* ---------- Project Filtering ---------- */
  function initProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');

        const filter = btn.dataset.filter;
        cards.forEach((card) => {
          const categories = (card.dataset.category || '').split(',').map((c) => c.trim().toLowerCase());
          const show = filter === 'all' || categories.includes(filter.toLowerCase());
          card.style.display = show ? 'flex' : 'none';
        });
      });
    });
  }

  /* ---------- Project Case Study Data & Modal ---------- */
  const PROJECT_CASE_STUDIES = {
    ctms: {
      title: 'COMSATS Transport Management System (CTMS)',
      category: 'Full-Stack • Backend • Mobile',
      status: 'Completed (Web Platform) • Active Prototype (Mobile)',
      github: 'https://github.com/asadabbasse2006/COMSATS-Transport-Management-System-Web',
      stack: ['Python', 'Django', 'MySQL', 'Flutter', 'Firebase Auth', 'Firestore', 'Google Maps API', 'REST APIs'],
      overview:
        'A comprehensive university transit management solution engineered to solve commuter logistics for students, drivers, and administrative staff at COMSATS University Islamabad. The platform addresses bus capacity, live location transparency, student transport fee validation, and security check-ins.',
      architecture:
        'Built with a dual architecture: a robust Django backend with a relational MySQL database serving over 1,000 student records across multi-campus transit routes, paired with a cross-platform Flutter mobile application designed for real-time driver tracking and student digital boarding passes.',
      features: [
        'Role-Based Dashboards: Granular access control for Students, Drivers, and Administrators with session security.',
        'Route & Bus Schedule Management: Live tracking of transit fleets, designated stops, and vehicle capacity allocation.',
        'Transport Fee & Verification Engine: Real-time validation of semester transport dues with administrative approval workflows.',
        'QR-Code Boarding Passes: Instant student identity and transport eligibility verification at vehicle entrance.',
        'Interactive Bus Tracking: Integrated Google Maps SDK for real-time route pathing and estimated arrival times.',
        'Operational Modules: Centralized attendance logging, announcements broadcasts, and student grievance ticketing.'
      ],
      challenges: [
        'Resolving cross-platform Gradle configuration conflicts and dependency locks across Flutter Android/Web builds.',
        'Designing a normalized relational MySQL schema to avoid data anomalies during peak-hour attendance surges (1,000+ simultaneous check-ins).',
        'Configuring Google Maps SDK and billing thresholds while engineering smooth location updates without draining driver battery life.'
      ],
      learnings:
        'Strengthened production Django database query optimization, transactional database design, and mobile-to-cloud synchronization workflows.'
    },
    'restaurant-ai': {
      title: 'AI Restaurant Ordering Assistant',
      category: 'Artificial Intelligence • Backend Engineering',
      status: 'Completed',
      github: 'https://github.com/asadabbasse2006',
      stack: ['Python', 'Google Gemini API', 'google-genai SDK', 'Function Calling', 'JSON Schema Validation'],
      overview:
        'An intelligent, conversational dining assistant powered by Google\'s Gemini LLM. It bridges natural human conversational intent with precise, deterministic point-of-sale restaurant actions without relying on rigid command syntax.',
      architecture:
        'Utilizes Gemini 1.5/2.0 API with structured function calling. When a customer speaks or types naturally, the assistant reasons over the intent, extracts quantities and menu options, and executes native Python tool handlers that modify the order state.',
      features: [
        'Natural-Language Item Selection: Understands colloquial orders such as "Can I get two spicy chicken burgers and an extra cheese dip?"',
        'Deterministic Function Calling: Maps conversational turns into strictly typed function signatures: `add_item`, `remove_item`, and `get_bill`.',
        'Dynamic Bill & Tax Calculation: Tracks itemized lines, quantity adjustments, discount thresholds, and real-time total updates.',
        'Conversational State Management: Maintains active ticket context across multi-turn exchanges with graceful error correction.'
      ],
      challenges: [
        'Preventing hallucinations: Ensuring the LLM only accepts items genuinely in the restaurant catalog rather than fabricating imaginary items.',
        'Managing conversational ambiguity: Handling order cancellations, conditional updates ("make one without pickles"), and clarification prompts.'
      ],
      learnings:
        'Gained deep experience in schema-bound LLM engineering, prompt grounding, tool orchestration, and resilient error recovery patterns.'
    },
    'rag-knowledge': {
      title: 'RAG Knowledge Base & Document Intelligence',
      category: 'Generative AI • Information Retrieval',
      status: 'In Progress • Active Research',
      github: 'https://github.com/asadabbasse2006',
      stack: ['Python', 'LangChain', 'OpenAI / Gemini Embeddings', 'ChromaDB / FAISS', 'Vector Search', 'RAG'],
      overview:
        'An enterprise-grade document question-answering architecture that allows users to query complex technical manuals, policy PDFs, and engineering documents with grounded, citation-backed answers.',
      architecture:
        'Implements a modern Retrieval-Augmented Generation (RAG) pipeline: document ingestion, semantic recursive chunking, dense vector embedding generation, vector database storage, hybrid retrieval, and context-injected LLM synthesis.',
      features: [
        'Document Ingestion & Preprocessing: Handles multi-format files (PDF, Markdown, TXT) with structure extraction.',
        'Semantic Chunking Strategy: Splits text with configurable token windows and overlaps to preserve semantic continuity.',
        'Dense Vector Embeddings: Encodes chunks into high-dimensional vector spaces for fast cosine similarity search.',
        'Context-Grounded Generation: Synthesizes concise answers strictly bound to retrieved passages to eliminate fabrication.',
        'Source Citations & Transparency: Highlights document titles, page numbers, and exact reference snippets alongside every response.'
      ],
      challenges: [
        'Tuning chunk sizes and overlap factors to balance contextual richness against retrieval precision and token budget.',
        'Mitigating hallucinated answers when queried knowledge is missing from the document corpus by implementing strict boundary guards.'
      ],
      learnings:
        'Mastered LangChain orchestration, vector database querying, similarity metrics, and techniques for evaluating retrieval precision.'
    },
    'ecommerce-inventory': {
      title: 'E-Commerce & High-Concurrency Inventory System',
      category: 'Backend Engineering • Relational Databases',
      status: 'Completed Backend',
      github: 'https://github.com/asadabbasse2006',
      stack: ['Python', 'FastAPI / Django', 'Neon PostgreSQL', 'SQLAlchemy', 'REST APIs', 'JWT Auth'],
      overview:
        'A high-performance backend architecture supporting online retail operations, catalog indexing, cart persistence, inventory stock locking, and transactional order checkout.',
      architecture:
        'Built with a cloud-native relational PostgreSQL database hosted on Neon. Implements clean repository patterns separating business domain logic from data persistence layers.',
      features: [
        'Product & Catalog Management: Hierarchical category models, attribute filters, and search indexing.',
        'Atomic Inventory Reservation: Prevents race conditions and overselling during simultaneous customer checkout requests.',
        'Cart & Checkout State Machine: Manages active customer shopping baskets with expiry windows and stock re-crediting.',
        'Secure Role-Based REST APIs: Endpoints for shoppers and store administrators with JWT token protection.'
      ],
      challenges: [
        'Designing atomic database transactions and row-level locking to handle simultaneous checkout attempts for scarce inventory.',
        'Optimizing SQL queries with composite indexes to maintain sub-50ms API response times across catalog pagination.'
      ],
      learnings:
        'Deepened mastery of ACID transaction isolation levels, connection pooling with Neon PostgreSQL, and robust REST API design.'
    },
    'fastapi-backend': {
      title: 'FastAPI Microservices & Asynchronous REST Suite',
      category: 'Backend Engineering • Cloud & Docker',
      status: 'Completed',
      github: 'https://github.com/asadabbasse2006',
      stack: ['FastAPI', 'SQLModel / SQLAlchemy', 'Neon PostgreSQL', 'JWT Authentication', 'Docker', 'Pytest'],
      overview:
        'A suite of production-grade REST APIs demonstrating asynchronous Python backend patterns, modular architectural separation, automated documentation, and containerized deployment.',
      architecture:
        'Uses FastAPI\'s asynchronous event loop with SQLModel (Pydantic + SQLAlchemy) to provide end-to-end type safety from database models to HTTP request/response payloads.',
      features: [
        'Asynchronous CRUD Architecture: High-throughput async database sessions delivering rapid response times.',
        'Secure Authentication: OAuth2 password flow with JWT token generation, password hashing (bcrypt), and role validation.',
        'Users & Tasks API Domain: Comprehensive endpoints with filtering, sorting, pagination, and data validation.',
        'Docker Local Workflow: Containerized environment ensuring reproducibility across development and production targets.',
        'Automated OpenAPI Docs: Interactive Swagger UI and ReDoc generated dynamically from type annotations.'
      ],
      challenges: [
        'Structuring clean dependency injection chains for database sessions and authenticated user context.',
        'Managing async database migrations and connection lifecycles in containerized Docker setups.'
      ],
      learnings:
        'Mastered modern Python async programming, Pydantic validation models, SQLModel ORM capabilities, and containerized development.'
    },
    'hospital-management': {
      title: 'Hospital Management Desktop System',
      category: 'Software Engineering Milestone • Relational Databases',
      status: 'Completed Academic Milestone',
      github: 'https://github.com/asadabbasse2006/Hospital-Management-System',
      stack: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'OOP Architecture'],
      overview:
        'A multi-tier desktop clinical management platform engineered to streamline patient admissions, doctor allocations, appointment queues, and hospital billing workflows.',
      architecture:
        'Built using clean Object-Oriented Design in Java, with JavaFX supplying an interactive desktop graphical user interface and JDBC connecting directly to a structured MySQL database.',
      features: [
        'Three Role-Based Panels: Distinct workspaces tailored for Administrators, Medical Doctors, and Patients.',
        '500+ Patient & Doctor Records: Fast indexed querying and structured storage across clinical departments.',
        'CRUD Across 5+ Core Modules: Full lifecycle management for patients, medical staff, appointment slots, ward beds, and invoices.',
        'JDBC Connection Layer: Custom database abstraction layer managing SQL queries, statements, and result sets securely.'
      ],
      challenges: [
        'Designing an ergonomic JavaFX interface with responsive navigation across multiple complex data entry forms.',
        'Writing raw JDBC queries with parameterized statements to guard against SQL injection vulnerabilities.'
      ],
      learnings:
        'Solidified software engineering fundamentals, OOP principles, relational database design, and desktop application lifecycle management.'
    }
  };

  function initCaseStudyModal() {
    const overlay = document.getElementById('case-study-modal');
    const closeBtn = document.getElementById('case-modal-close');
    if (!overlay || !closeBtn) return;

    function openModal(id) {
      const data = PROJECT_CASE_STUDIES[id];
      if (!data) return;

      document.getElementById('modal-category').textContent = data.category;
      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-status').textContent = data.status;

      // Status pill class
      const statusBadge = document.getElementById('modal-status');
      statusBadge.className = 'project-status-badge';
      if (data.status.includes('Completed')) statusBadge.classList.add('status--completed');
      else if (data.status.includes('Progress')) statusBadge.classList.add('status--progress');
      else statusBadge.classList.add('status--research');

      document.getElementById('modal-overview').textContent = data.overview;
      document.getElementById('modal-architecture').textContent = data.architecture;

      // Features list
      const featList = document.getElementById('modal-features');
      featList.innerHTML = '';
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        featList.appendChild(li);
      });

      // Challenges list
      const challList = document.getElementById('modal-challenges');
      challList.innerHTML = '';
      data.challenges.forEach((ch) => {
        const li = document.createElement('li');
        li.textContent = ch;
        challList.appendChild(li);
      });

      document.getElementById('modal-learnings').textContent = data.learnings;

      // Stack tags
      const stackContainer = document.getElementById('modal-stack');
      stackContainer.innerHTML = '';
      data.stack.forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech;
        stackContainer.appendChild(span);
      });

      // GitHub link
      const githubLink = document.getElementById('modal-github-link');
      if (githubLink) {
        githubLink.href = data.github;
      }

      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeModal() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-case-study]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.dataset.caseStudy;
        openModal(id);
      });
    });

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ---------- Command Palette Dialog (Cmd+K / Ctrl+K) ---------- */
  function initCommandPalette() {
    const palette = document.getElementById('command-palette');
    const trigger = document.getElementById('cmdk-trigger');
    const input = document.getElementById('cmdk-input');
    const list = document.getElementById('cmdk-list');
    if (!palette || !input || !list) return;

    const items = Array.from(list.querySelectorAll('li'));
    let active = -1;
    let lastFocus = null;

    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-controls', list.id);
    input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-autocomplete', 'list');

    items.forEach((li, i) => {
      li.id = 'cmdk-item-' + i;
      li.setAttribute('aria-selected', 'false');
    });

    const visibleItems = () => items.filter((li) => !li.hidden);

    function setActive(index) {
      const visible = visibleItems();
      items.forEach((li) => {
        li.classList.remove('is-selected');
        li.setAttribute('aria-selected', 'false');
      });
      if (!visible.length) {
        active = -1;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      active = (index + visible.length) % visible.length;
      const li = visible[active];
      li.classList.add('is-selected');
      li.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', li.id);
      li.scrollIntoView({ block: 'nearest' });
    }

    function open() {
      lastFocus = document.activeElement;
      palette.hidden = false;
      input.value = '';
      items.forEach((li) => (li.hidden = false));
      setActive(0);
      input.focus();
      document.body.style.overflow = 'hidden';
    }

    function close() {
      palette.hidden = true;
      document.body.style.overflow = '';
      const target = lastFocus && document.contains(lastFocus) ? lastFocus : trigger;
      if (target) target.focus();
    }

    function run(li) {
      const target = li.dataset.target;
      const action = li.dataset.action;
      const caseStudy = li.dataset.caseStudy;

      close();

      if (target) {
        const section = document.querySelector(target);
        if (section) {
          setTimeout(() => section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }), 60);
        }
      } else if (action === 'resume') {
        const resumeLink = document.querySelector('.btn-resume');
        if (resumeLink) resumeLink.click();
      } else if (action === 'copy-email') {
        const copyBtn = document.getElementById('copy-email-btn');
        if (copyBtn) copyBtn.click();
      } else if (action === 'toggle-theme') {
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) themeBtn.click();
      } else if (caseStudy) {
        const btn = document.querySelector(`[data-case-study="${caseStudy}"]`);
        if (btn) btn.click();
      }
    }

    if (trigger) trigger.addEventListener('click', open);
    palette.querySelectorAll('[data-cmdk-close]').forEach((el) => el.addEventListener('click', close));

    document.addEventListener('keydown', (e) => {
      const isK = e.key === 'k' || e.key === 'K';
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        palette.hidden ? open() : close();
      } else if (e.key === 'Escape' && !palette.hidden) {
        close();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive(active + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive(active - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const li = visibleItems()[active];
        if (li) run(li);
      } else if (e.key === 'Tab') {
        e.preventDefault();
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      items.forEach((li) => {
        const label = li.textContent.toLowerCase();
        li.hidden = q.length > 0 && !label.includes(q);
      });
      setActive(0);
    });

    items.forEach((li) => li.addEventListener('click', () => run(li)));
  }

  /* ---------- Custom Cursor ---------- */
  function initCustomCursor() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let targetX = ringX;
    let targetY = ringY;
    let rafId = null;

    function animateRing() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      if (Math.abs(targetX - ringX) > 0.1 || Math.abs(targetY - ringY) > 0.1) {
        rafId = requestAnimationFrame(animateRing);
      } else {
        rafId = null;
      }
    }

    window.addEventListener('mousemove', (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId === null) rafId = requestAnimationFrame(animateRing);
    });

    const interactiveSelectors = 'a, button, [role="button"], input, textarea, .project-card, .skill-chip, .roadmap-node, .community-card';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelectors)) ring.classList.add('is-active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelectors)) ring.classList.remove('is-active');
    });
  }

  /* ---------- Stat Widget Fallback (GitHub) ---------- */
  function initStatWidgets() {
    const widgets = document.querySelectorAll('img[data-widget]');
    if (!widgets.length) return;

    const TIMEOUT_MS = 9000;

    widgets.forEach((img) => {
      let settled = false;
      let timer = null;

      const useFallback = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        const box = document.createElement('div');
        box.className = 'widget-fallback';
        const message = document.createElement('p');
        message.textContent = 'Live GitHub activity card is loading or temporarily rate-limited.';
        box.appendChild(message);
        if (img.dataset.fallbackHref) {
          const link = document.createElement('a');
          link.href = img.dataset.fallbackHref;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = img.dataset.fallbackLabel || 'View on GitHub ↗';
          box.appendChild(link);
        }
        img.replaceWith(box);
      };

      img.addEventListener('error', useFallback);
      img.addEventListener('load', () => {
        if (img.naturalWidth === 0) { useFallback(); return; }
        settled = true;
        clearTimeout(timer);
      });

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          if (!settled) timer = setTimeout(useFallback, TIMEOUT_MS);
        }, { rootMargin: '200px 0px' });
        observer.observe(img);
      }
    });
  }

  /* ---------- DOM Initialization ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLoadingScreen();
    initNavbar();
    initScrollSpy();
    initBackToTop();
    initFooterYear();
    initCopyEmail();
    initContactForm();
    initProjectFilters();
    initCaseStudyModal();
    initCommandPalette();
    initCustomCursor();
    initStatWidgets();
  });
})();
