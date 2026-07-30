/* =========================================================
   ASAD ABBAS — PORTFOLIO
   particles.js — lightweight hero canvas particle field
   ========================================================= */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const hero = document.querySelector('.hero');
    if (!canvas || !hero) return;

    // Respect reduced-motion: leave the canvas empty rather than animating it
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let width, height, particles, dpr;
    let running = true;
    let rafId = null;

    const COLORS = ['rgba(59,130,246,', 'rgba(6,182,212,', 'rgba(56,189,248,'];
    const LINK_DISTANCE = 130;

    function particleCount() {
      const area = width * height;
      // Scale with viewport, capped for performance
      return Math.min(90, Math.max(28, Math.round(area / 18000)));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      const count = particleCount();
      particles = new Array(count).fill(0).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    }

    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + '0.75)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = p.color + (0.12 * (1 - dist / LINK_DISTANCE)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(step);
    }

    function start() {
      if (running || document.hidden) return;
      running = true;
      rafId = requestAnimationFrame(step);
    }
    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
    }

    resize();
    start();

    window.addEventListener('resize', resize);

    // Pause when the tab isn't visible (performance)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    // Pause when the hero scrolls out of view
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => (entry.isIntersecting ? start() : stop()));
        },
        { threshold: 0 }
      );
      observer.observe(hero);
    }
  }

  document.addEventListener('DOMContentLoaded', initParticles);
})();