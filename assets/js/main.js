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
    let finished = false;
    let timer = null;

    const tick = () => {
      if (finished) return;
      progress = Math.min(progress + Math.random() * 18 + 6, 90);
      bar.style.width = progress + '%';
      timer = setTimeout(tick, 120);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      bar.style.width = '100%';
      setTimeout(() => {
        screen.classList.add('is-hidden');
        screen.setAttribute('aria-hidden', 'true');
      }, prefersReducedMotion ? 0 : 200);
    };

    tick();
    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }
    // Safety net: never keep the page behind the loader for long, even if a CDN asset is slow
    setTimeout(finish, 1800);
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
    const status = document.getElementById('copy-status');
    if (!btn || !text) return;

    const say = (message) => {
      if (!status) return;
      status.textContent = message;
      setTimeout(() => { status.textContent = ''; }, 2500);
    };

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text.textContent.trim());
        const icon = btn.querySelector('i');
        icon.classList.replace('bi-clipboard', 'bi-check-lg');
        setTimeout(() => icon.classList.replace('bi-check-lg', 'bi-clipboard'), 1600);
        say('Email address copied to clipboard.');
      } catch (err) {
        say('Could not copy automatically. The mail link still works.');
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

  /* ---------- Lightbox (certificates) ----------
     Opt-in per card: add `data-lightbox-item` and, optionally, `data-image="path/to/certificate.png"`
     (plus `data-image-alt`) to a .certificate-card. Cards without the attribute stay static. */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const content = document.getElementById('lightbox-content');
    const closeBtn = document.getElementById('lightbox-close');
    const items = document.querySelectorAll('[data-lightbox-item]');
    if (!lightbox || !content || !closeBtn || !items.length) return;

    let lastFocus = null;

    function el(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    }

    function open(item) {
      lastFocus = document.activeElement;
      const title = item.querySelector('h3, h4')?.textContent || '';
      const sub = item.querySelector('p')?.textContent || '';
      const card = el('div', 'lightbox-card');

      if (item.dataset.image) {
        const img = el('img', 'lightbox-image');
        img.src = item.dataset.image;
        img.alt = item.dataset.imageAlt || title;
        card.appendChild(img);
      } else {
        const icon = el('i', 'bi bi-patch-check lightbox-icon');
        icon.setAttribute('aria-hidden', 'true');
        card.appendChild(icon);
      }
      card.appendChild(el('h3', 'lightbox-title', title));
      card.appendChild(el('p', 'lightbox-sub', sub));

      content.replaceChildren(card);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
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
      if (lightbox.hidden) return;
      if (e.key === 'Escape') close();
      // The close button is the only focusable control: keep focus inside the dialog
      if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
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
    let active = -1;
    let lastFocus = null;

    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-controls', list.id);
    input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-autocomplete', 'list');
    items.forEach((li, i) => {
      li.style.setProperty('--delay', i);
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
      close();
      if (target) {
        const section = document.querySelector(target);
        if (section) setTimeout(() => section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }), 60);
      } else if (action === 'resume') {
        const resumeLink = document.querySelector('.btn-resume');
        if (resumeLink) resumeLink.click();
      } else if (action === 'copy-email') {
        const copyBtn = document.getElementById('copy-email-btn');
        if (copyBtn) copyBtn.click();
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
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const li = visibleItems()[active];
        if (li) run(li);
      } else if (e.key === 'Tab') {
        e.preventDefault(); // the search field is the only tab stop inside the dialog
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
    let rafId = null;

    function animateRing() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      // Only keep looping while the ring is still catching up to the pointer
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

    const interactive = 'a, button, [role="button"], input, textarea, .project-card, .skill-tag';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactive)) ring.classList.add('is-active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactive)) ring.classList.remove('is-active');
    });
  }

  /* ---------- Optional third-party stat widgets ----------
     The GitHub/LeetCode images come from free external services that can be slow, rate-limited,
     or offline. If one fails (or takes too long once it is near the viewport), replace it with a
     plain link to the real profile so the section never shows a broken image. */
  function initStatWidgets() {
    const widgets = document.querySelectorAll('img[data-widget]');
    if (!widgets.length) return;
    const TIMEOUT_MS = 12000;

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
        message.textContent = 'Live stats are unavailable right now.';
        box.appendChild(message);
        if (img.dataset.fallbackHref) {
          const link = document.createElement('a');
          link.href = img.dataset.fallbackHref;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = img.dataset.fallbackLabel || 'Open profile';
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

      // Lazy images only start downloading near the viewport, so start the clock then
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          if (!settled) timer = setTimeout(useFallback, TIMEOUT_MS);
        }, { rootMargin: '300px 0px' });
        observer.observe(img);
      }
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
    initStatWidgets();
  });
})();
