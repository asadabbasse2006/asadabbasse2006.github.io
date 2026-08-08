/* =========================================================
   ASAD ABBAS — PORTFOLIO
   main.js — core UI interactions
   ========================================================= */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Loading screen ---------- */
  function initLoadingScreen() {
    const screen = document.getElementById('loading-screen');
    const bar = document.getElementById('loader-progress');
    if (!screen || !bar) return;

    let progress = 0;
    const tick = () => {
      progress += Math.random() * 18 + 6;
      bar.style.width = Math.min(progress, 100) + '%';
      if (progress < 100) {
        window.__loaderTimeout = setTimeout(tick, 140);
      }
    };
    tick();

    window.addEventListener('load', () => {
      bar.style.width = '100%';
      setTimeout(() => {
        screen.classList.add('is-hidden');
        setTimeout(() => screen.setAttribute('aria-hidden', 'true'), 650);
      }, 350);
    });

    // Safety net: never trap the user behind the loader
    setTimeout(() => screen.classList.add('is-hidden'), 4000);
  }

  /* ---------- Navbar: solid-on-scroll + mobile toggle ---------- */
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

      links.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          links.classList.remove('is-open');
          toggle.classList.remove('is-active');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* ---------- Scrollspy: highlight active nav link ---------- */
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
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Footer year ---------- */
  function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Copy email ---------- */
  function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const text = document.getElementById('email-copy-text');
    if (!btn || !text) return;

    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(text.textContent.trim());
        const icon = btn.querySelector('i');
        icon.classList.remove('bi-clipboard');
        icon.classList.add('bi-check-lg');
        setTimeout(() => {
          icon.classList.remove('bi-check-lg');
          icon.classList.add('bi-clipboard');
        }, 1600);
      } catch (err) {
        /* Clipboard API unavailable — fail silently, mailto link still works */
      }
    });
  }

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      status.textContent = 'Please fill in every field before sending.';
      status.style.color = 'var(--highlight)';
      form.reportValidity();
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    status.textContent = 'Sending your message...';
    status.style.color = 'var(--success)';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        status.textContent =
          'Message sent successfully! I\'ll get back to you soon.';
        status.style.color = 'var(--success)';

        form.reset();
      } else {
        const data = await response.json();

        if (data.errors) {
          status.textContent =
            data.errors.map((error) => error.message).join(', ');
        } else {
          status.textContent =
            'Something went wrong. Please try again.';
        }

        status.style.color = 'var(--highlight)';
      }
    } catch (error) {
      status.textContent =
        'Unable to send your message. Please try again later.';
      status.style.color = 'var(--highlight)';
    }

    submitButton.disabled = false;
    submitButton.textContent = 'Send Message';
  });
}

  /* ---------- Project filtering ---------- */
  function initProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card-mini');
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
          const categories = (card.dataset.category || '').split(',');
          const show = filter === 'all' || categories.includes(filter);
          card.hidden = !show;
        });
      });
    });
  }

  /* ---------- Lightbox (certificates) ---------- */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const content = document.getElementById('lightbox-content');
    const closeBtn = document.getElementById('lightbox-close');
    const items = document.querySelectorAll('[data-lightbox-item]');
    if (!lightbox || !content || !items.length) return;

    function open(item) {
      const title = item.querySelector('h4')?.textContent || '';
      const sub = item.querySelector('p')?.textContent || '';
      content.innerHTML =
        '<div class="lightbox-card">' +
        '<i class="bi bi-patch-check" style="font-size:3rem;color:var(--primary);"></i>' +
        '<h3 style="margin-top:16px;color:#fff;">' + title + '</h3>' +
        '<p style="color:var(--text-muted);margin-top:6px;">' + sub + '</p>' +
        '</div>';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }
    function close() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
    }

    items.forEach((item) => {
      item.addEventListener('click', () => open(item));
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(item);
        }
      });
    });

    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) close();
    });
  }

  /* ---------- Command palette ---------- */
  function initCommandPalette() {
    const palette = document.getElementById('command-palette');
    const trigger = document.getElementById('cmdk-trigger');
    const input = document.getElementById('cmdk-input');
    const list = document.getElementById('cmdk-list');
    if (!palette || !input || !list) return;

    const items = Array.from(list.querySelectorAll('li'));
    items.forEach((li, i) => li.style.setProperty('--delay', i));

    function open() {
      palette.hidden = false;
      input.value = '';
      items.forEach((li) => (li.hidden = false));
      setTimeout(() => input.focus(), 30);
      document.body.style.overflow = 'hidden';
    }
    function close() {
      palette.hidden = true;
      document.body.style.overflow = '';
      if (trigger) trigger.focus();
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

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      items.forEach((li) => {
        const label = li.textContent.toLowerCase();
        li.hidden = q.length > 0 && !label.includes(q);
      });
    });

    items.forEach((li) => {
      li.addEventListener('click', () => {
        const target = li.dataset.target;
        const action = li.dataset.action;
        close();
        if (target) {
          const el = document.querySelector(target);
          if (el) setTimeout(() => el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }), 60);
        } else if (action === 'resume') {
          const resumeLink = document.querySelector('.btn-resume');
          if (resumeLink) resumeLink.click();
        } else if (action === 'copy-email') {
          const copyBtn = document.getElementById('copy-email-btn');
          if (copyBtn) copyBtn.click();
        }
      });
    });
  }

  /* ---------- Custom cursor ---------- */
  function initCustomCursor() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let targetX = ringX;
    let targetY = ringY;

    window.addEventListener('mousemove', (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      targetX = e.clientX;
      targetY = e.clientY;
    });

    function animateRing() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const interactive = 'a, button, [role="button"], input, textarea, .project-card, .skill-tag';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactive)) ring.classList.add('is-active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactive)) ring.classList.remove('is-active');
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initNavbar();
    initScrollSpy();
    initBackToTop();
    initFooterYear();
    initCopyEmail();
    initContactForm();
    initProjectFilters();
    initLightbox();
    initCommandPalette();
    initCustomCursor();
  });
})();

function initLeetCodeStats() {
  const username = 'YOUR_LEETCODE_USERNAME';
  fetch(`https://leetcode-stats-api.herokuapp.com/${username}`)
    .then((res) => res.json())
    .then((data) => {
      const solvedEl = document.getElementById('lc-solved');
      if (solvedEl && data.totalSolved) solvedEl.dataset.count = data.totalSolved;
      const rankEl = document.getElementById('lc-rating');
      if (rankEl && data.ranking) rankEl.textContent = data.ranking;
    })
    .catch(() => { /* API unreachable — placeholders stay as-is */ });
}

function initGitHubStats() {
  fetch('https://api.github.com/users/YOUR_GITHUB_USERNAME')
    .then((res) => res.json())
    .then((data) => {
      const cards = document.querySelectorAll('.github-stats .stat-num');
      if (cards[0]) cards[0].dataset.count = data.public_repos;
      if (cards[2]) cards[2].dataset.count = data.followers;
    })
    .catch(() => {});
  fetch(`https://api.github.com/users/asadabbasse2006/repos?per_page=100`)
    .then((res) => res.json())
    .then((repos) => {
      const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
      const el = document.querySelectorAll('.github-stats .stat-num')[1];
      if (el) el.dataset.count = stars;
    })
    .catch(() => {});
}