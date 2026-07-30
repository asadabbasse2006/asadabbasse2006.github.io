# Asad Abbas — Portfolio

A premium, dark-mode-only personal portfolio for a Backend & AI Software Engineer, built with
plain HTML5, CSS3, and vanilla JavaScript (plus Bootstrap 5 for grid/icons and a scoped Tailwind
utility layer). No frameworks, no build step — open `index.html` and it runs.

## Project Structure

```
portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css         # design tokens + all component styles
│   │   ├── responsive.css    # breakpoints (1200 / 992 / 768 / 576px) + reduced-motion
│   │   └── animations.css    # keyframes + scroll-reveal states
│   ├── js/
│   │   ├── main.js           # navbar, mobile menu, scrollspy, command palette, forms, lightbox
│   │   ├── animations.js     # scroll reveal, typing animation, counters, magnetic buttons
│   │   └── particles.js      # hero canvas particle background
│   ├── images/                # project screenshots, profile photo, OG cover
│   ├── icons/                  # favicon, apple-touch-icon
│   └── resume/                 # Asad-Abbas-Resume.pdf
└── README.md
```

## Running locally

No build tools required. Either:

- Open `index.html` directly in a browser, or
- Serve the folder locally for the most accurate behavior (some browsers restrict
  `fetch`/module features on `file://`): `python3 -m http.server` from inside `portfolio/`,
  then visit `http://localhost:8000`.

## What's real vs. placeholder right now

- **Real:** the Fantech Labs internship (Software Engineering Intern, July 6 2026–present), the
  CTMS (COMSATS Transport Management System) project, and the Gemini-powered restaurant ordering
  chatbot are described from actual work.
- **Placeholder / to replace:**
  - Profile photo (`.hero-photo-placeholder`), OG cover image, favicon files
  - `assets/resume/Asad-Abbas-Resume.pdf` (add the real file with this exact name, or update the
    `href` in `index.html`)
  - Social links (GitHub/LinkedIn/YouTube/email) — placeholders in the hero, contact, and footer
  - GitHub stats/contribution graph, LeetCode stats — marked with `data-widget` attributes so
    they're easy to find and wire up to a real API or a service like GitHub Readme Stats
  - Testimonials, certificate images, and several "Planned"/"In Progress" project cards
  - Contact form has no backend (this stack is intentionally backend-free) — connect it to a
    service like Formspree, Getform, or a serverless endpoint by setting the `<form>` `action`
    and removing/adjusting the JS `preventDefault` handling in `main.js`

## Adding new content (by design, no layout changes needed)

- **New project:** duplicate a `.project-card` (Featured) or `.project-card-mini` (All Projects)
  block in `index.html`, set `data-category` for filtering, and pick a `badge-status` class
  (`--completed`, `--progress`, `--research`).
- **New certificate:** duplicate a `.certificate-card` block; it's already wired into the lightbox
  via `data-lightbox-item`.
- **New "Currently Learning" or roadmap item:** duplicate a `.learning-card` or `.roadmap-step`
  block — no CSS changes required.
- **New Insights article:** duplicate an `.insight-card` block.
- **New command palette command:** add an `<li>` to `#cmdk-list` with `data-target="#section-id"`.

## Accessibility & performance notes

- Semantic landmarks (`header`, `main`, `section[aria-labelledby]`, `footer`), skip-to-content
  link, visible focus states, and `aria-live` status on the contact form.
- `prefers-reduced-motion` disables scroll-reveal animation, blob/shape drift, typing animation,
  counters, magnetic buttons, hero parallax, and the particle canvas.
- Custom cursor and particle canvas are both disabled automatically on touch devices.
- The particle system pauses via `IntersectionObserver`/`visibilitychange` when off-screen or the
  tab is backgrounded.

## Tech stack constraints

Only HTML5, CSS3, vanilla JavaScript, Bootstrap 5 (CDN, grid/icons/bundle JS only), and Tailwind
CSS (CDN, loaded with a `tw-` prefix and `preflight: false` so it never conflicts with Bootstrap
or the custom design system). No React/Vue/Angular, no Node build step, no backend framework.
