# Interactive Desktop Portfolio (Full-Stack)

A clean, modular, zero-dependency full-stack portfolio built from scratch with the exact same visual layout, color grading, typography, pastel showcase mockups, and animations.

Every link, name, monogram, bio, social handle, project, service, and contact address is loaded from **`data/portfolio.json`** — so clicking anything takes visitors to **your** links and projects.

## Folder Structure

```text
Portfolio/
├── package.json               # Scripts: npm start / npm run dev (zero external deps)
├── data/
│   ├── portfolio.json         # Single source of truth for all site content & links
│   └── messages.json          # Contact form inquiries submitted via POST /api/contact
├── server/
│   └── index.js               # Node.js backend: static server + REST API
└── public/
    ├── index.html             # Frontend shell
    ├── admin.html             # Local visual editor for profile, links, projects & inbox
    ├── css/
    │   ├── tokens.css         # Color palette, spacing, radii, shadows, easing curves
    │   ├── base.css           # Reset, typography, buttons, accordions, footer
    │   ├── desktop-hero.css   # Interactive desktop OS hero, gradients, floating icons
    │   ├── sections.css       # Showcase mockups, about panel, services, build, contact
    │   └── animations.css     # Keyframes, scroll reveal, word-reveal, progress bar
    ├── js/
    │   ├── main.js            # Loads /api/portfolio (falls back to default-data.js)
    │   ├── default-data.js    # Static fallback for GitHub Pages / file:// opening
    │   ├── render.js          # Dynamically renders every section & clickable link
    │   └── interactions.js    # Clock, speech bubble, filters, reveals, contact form
    └── assets/
        ├── avatar.jpg             # Glossy 3D avatar (default)
        ├── avatar-glossy-v2.jpg   # Alternate glossier vinyl-style 3D avatar
        ├── photo-centered.jpg     # Cropped real portrait photo
        └── original-photo.jpg     # Original uploaded photo
```

## Quick Start

Requires Node.js 18+. No `npm install` needed!

```bash
npm start
```

- Portfolio: `http://127.0.0.1:3000`
- Local Editor (name, links, projects, messages): `http://127.0.0.1:3000/admin`

## How to Customize

1. **Via the browser editor** (easiest): open `http://127.0.0.1:3000/admin`, update your name, monogram, bio, email, LinkedIn/Instagram/GitHub links, avatar choice, and projects, then click **Save changes**.
2. **Directly in JSON**: edit `data/portfolio.json` and refresh the page.
3. **Add a live/repo link to any project**: set `liveUrl` and `repoUrl` inside that project object in `data/portfolio.json` — clickable `View live ↗` and `Source code ↗` links automatically appear inside the project's expanded card.
4. **Swap your hero image**: set `profile.avatar.src` in `data/portfolio.json` to:
   - `assets/avatar.jpg`
   - `assets/avatar-glossy-v2.jpg`
   - `assets/photo-centered.jpg`

## Backend API Endpoints

- `GET  /api/health` — Server status check
- `GET  /api/portfolio` — Returns `data/portfolio.json`
- `POST /api/portfolio` — Saves updated `data/portfolio.json` *(localhost only, or Bearer `ADMIN_TOKEN` env var)*
- `POST /api/contact` — Validates & saves a contact inquiry to `data/messages.json`
- `GET  /api/messages` — Lists saved inquiries *(localhost only, or Bearer `ADMIN_TOKEN` env var)*

## Static Deployment (Optional — e.g. GitHub Pages)

If you want to host just the frontend statically on GitHub Pages without the Node backend, copy your edited `data/portfolio.json` into `public/js/default-data.js` (`export const DEFAULT_PORTFOLIO_DATA = { ... };`) and deploy the contents of `public/`.
