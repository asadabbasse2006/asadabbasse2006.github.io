<div align="center">

# Asad Abbas — Developer Portfolio

Personal portfolio of a Software Engineering student and intern focused on backend development and applied AI.

[![Live site](https://img.shields.io/badge/live-asadabbasse2006.github.io-3B82F6?style=flat-square)](https://asadabbasse2006.github.io)
[![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-0F172A?style=flat-square&logo=github)](https://pages.github.com/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

**[View the live portfolio](https://asadabbasse2006.github.io)**

</div>

![Portfolio hero section](assets/images/preview.jpg)

## About this project

This repository contains the source of my personal website, [asadabbasse2006.github.io](https://asadabbasse2006.github.io). It is a static, dependency-free site written in plain HTML, CSS and JavaScript, with Bootstrap 5 used for its base styles and Bootstrap Icons for iconography. There is no build step and no package manager: the files in this repository are exactly what GitHub Pages serves.

The site is a single page with a dark theme by default and these sections: Hero, About, Skills, Experience, Currently Learning, AI Journey, Projects, GitHub, LeetCode, Achievements, Certifications, Services and Contact.

## Features

- **Command palette** — press `Ctrl + K` (or `⌘ + K`) to jump to any section, download the resume, or copy my email. Fully keyboard-navigable with the arrow keys and Enter.
- **Responsive layout** — designed for desktop, tablet and mobile, with a collapsing navigation menu below 1100 px.
- **Contact form** — submissions are delivered through [Formspree](https://formspree.io), with inline success and error messages.
- **Subtle motion** — a particle field in the hero, scroll-triggered reveals and animated counters. All motion respects `prefers-reduced-motion`.
- **Optional live stats** — the GitHub and LeetCode widgets come from third-party services. If one is slow or unavailable, it is replaced by a link to the real profile instead of a broken image.
- **SEO and sharing** — canonical URL, Open Graph and Twitter card metadata, JSON-LD structured data, favicon set and a 1200 × 630 social preview image.
- **Accessibility** — skip link, semantic landmarks and heading order, visible keyboard focus, labelled controls, and decorative icons hidden from assistive technology.

## Technologies

| Area | Used |
| --- | --- |
| Markup, styling, behaviour | HTML5, CSS3 (custom properties), vanilla JavaScript |
| UI base | [Bootstrap 5.3.3](https://getbootstrap.com) CSS and [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com), loaded from jsDelivr with Subresource Integrity |
| Typography | [Inter](https://rsms.me/inter/), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) via Google Fonts |
| Forms | [Formspree](https://formspree.io) |
| Stat widgets (optional) | ghchart.rshah.org, github-readme-stats and leetcard |
| Hosting | GitHub Pages |

## Project structure

```text
.
├── index.html                 # The whole page: markup, metadata and structured data
├── README.md
└── assets/
    ├── css/
    │   ├── style.css          # Design tokens (:root) and component styles
    │   ├── responsive.css     # Breakpoints and reduced-motion rules
    │   └── animations.css     # Keyframes and scroll-reveal states
    ├── js/
    │   ├── main.js            # Navigation, command palette, form, lightbox, stat-widget fallbacks
    │   ├── animations.js      # Scroll reveal, typing effect, counters, hero parallax
    │   └── particles.js       # Hero particle canvas
    ├── icons/                 # favicon.svg, favicon PNGs, apple-touch-icon.png
    ├── images/
    │   ├── pp.jpg             # Original portrait
    │   ├── pp-640.jpg         # Optimised portrait used on the page (JPEG fallback)
    │   ├── pp-640.webp        # Optimised portrait used on the page
    │   ├── og-cover.png       # Social sharing image (1200 × 630)
    │   └── preview.jpg        # Screenshot used in this README
    └── resume/
        └── Asad_Abbas_Resume.pdf
```

## Run it locally

No installation is required. Serve the folder with any static file server and open the printed address:

```bash
git clone https://github.com/asadabbasse2006/asadabbasse2006.github.io.git
cd asadabbasse2006.github.io

# Option 1: Python (already installed on most systems)
python -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then visit <http://localhost:8000>. Opening `index.html` directly from the file system also works, but a local server matches how GitHub Pages behaves.

## Customising

- **Content** lives directly in `index.html`, one `<section>` per block.
- **Colours, fonts and spacing** are CSS custom properties at the top of `assets/css/style.css`.
- **Certificate previews** — certificate cards are static by default. To open an image in the built-in lightbox, add `data-lightbox-item data-image="assets/images/your-certificate.png"` to a `.certificate-card`.
- **Third-party widgets** — to remove one, delete its `<img data-widget>` element. To keep one but control the fallback link, edit its `data-fallback-href` and `data-fallback-label` attributes.
- **Social image** — replace `assets/images/og-cover.png` with another 1200 × 630 image and keep the same filename.

## Deployment

The site is published with GitHub Pages as a user site, which serves the repository root straight from the `main` branch. The repository name must stay `asadabbasse2006.github.io` for the URL to remain `https://asadabbasse2006.github.io`.

To publish a change:

```bash
git add -A
git commit -m "Describe your change"
git push origin main
```

GitHub Pages usually redeploys within a minute or two. If you ever need to check or change the source, open **Settings → Pages** in the repository and confirm it is set to deploy from the `main` branch, `/ (root)` folder.

After deploying, link previews can be refreshed with the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/), which cache the social image aggressively.

## Connect

- Portfolio: [asadabbasse2006.github.io](https://asadabbasse2006.github.io)
- GitHub: [@asadabbasse2006](https://github.com/asadabbasse2006)
- LinkedIn: [in/asadabbasse2006](https://linkedin.com/in/asadabbasse2006)
- YouTube: [@asadabbasse2006](https://youtube.com/@asadabbasse2006)
- Email: [asadse2006@gmail.com](mailto:asadse2006@gmail.com)

---

Thanks for visiting. If you are hiring, collaborating, or just want to talk about backend systems and applied AI, I'd be glad to hear from you.

© Asad Abbas. All rights reserved.
