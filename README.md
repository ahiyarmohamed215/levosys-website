# Levosys — Company Website

Public responsive company website for **Levosys** (*"We help businesses grow and operate smarter, faster and better through technology."*), built with **React.js (JavaScript)**, **Vite**, **React Router**, **CSS Modules + CSS custom properties**, **Lucide React**, and a modular, lazy-loaded **Three.js** home-page 3D hero.

> **Pre-launch note:** Several owner-supplied assets and approvals remain pending (transparent vector logo, official brand-colour sheet, 3D hero sample/reference, three team profiles, project publication permissions/extended case studies, and `levosys.si` DNS confirmation). Track every pending item in [`CONTENT-CHECKLIST.md`](./CONTENT-CHECKLIST.md).

---

## Tech Stack

- **Framework:** React 19 (JavaScript — no TypeScript)
- **Bundler / Dev Server:** Vite 6
- **Routing:** React Router 7 (`BrowserRouter`)
- **Styling:** Plain CSS Modules (`*.module.css`) + central CSS custom properties (`src/styles/tokens.css`)
- **Icons:** `lucide-react`
- **3D Hero:** Modular, lazy-loaded `three` (`src/components/hero/HeroScene3D.jsx`) with automatic static SVG fallback (`src/components/hero/HeroFallback.jsx`)
- **Linting:** ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Backend:** None in v1 (direct `mailto:`, `tel:`, and WhatsApp links only — no enquiry form is connected)

---

## Local Development

### Prerequisites

- Node.js `>= 20` (developed on Node `v22.17.1`)
- npm `>= 10`

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Opens locally (typically `http://localhost:5173`).

### Lint code

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

Outputs static production assets to `dist/`.

### Preview the production build locally

```bash
npm run preview
```

---

## Project Structure

```text
├── public/
│   └── favicon.svg                  # Provisional SVG favicon derived from logo colours
├── src/
│   ├── assets/
│   │   ├── brand/levosys-logo.jpg   # Uploaded Levosys LS monogram logo (1024×1001 JPG)
│   │   ├── hero-reference/          # Drop zone + notes for 3D hero sample/reference
│   │   ├── projects/                # Drop zone for approved client screenshots
│   │   └── team/                    # Drop zone for approved team portraits
│   ├── components/
│   │   ├── common/                  # Badge, BrandSplash, Button, ContactCtaBand, Container, PageMeta, Reveal, ScrollToTop, SectionHeader
│   │   ├── hero/                    # HeroSection, HeroScene3D (lazy Three.js), HeroFallback, HeroErrorBoundary
│   │   ├── layout/                  # BrandMark, Header (floating top pill + mobile bottom app dock & More sheet), Footer
│   │   ├── projects/                # ProjectCard, ProjectCover, ProjectFilter
│   │   ├── services/                # ServiceCard
│   │   └── team/                    # TeamCard
│   ├── data/
│   │   ├── siteContent.js           # Brand copy, audiences, navigation, contact details, domainVerified flag
│   │   ├── services.js              # 6 confirmed service categories
│   │   ├── capabilities.js          # Delivery process, solution domains & pending tech-stack slots
│   │   ├── projects.js              # 5 confirmed projects & case-study schema
│   │   └── team.js                  # Exactly 3 team profile slots
│   ├── hooks/
│   │   ├── useReducedMotion.js      # Reactive prefers-reduced-motion media query hook
│   │   └── useWebGLSupport.js       # WebGL, save-data & low-power fallback detector
│   ├── layouts/
│   │   └── MainLayout.jsx           # Shared header, skip-link, route outlet & footer
│   ├── pages/                       # Home, About, Services, Capabilities, Projects, ProjectDetail, Team, Contact, NotFound
│   ├── routes/
│   │   ├── AppRoutes.jsx            # Lazy-loaded client-side route table
│   │   └── pageLoaders.js           # Dynamic route loaders preloaded during the 8s logo splash
│   ├── styles/
│   │   ├── tokens.css               # Brand colours, typography, spacing, radii, shadows & motion tokens
│   │   ├── reset.css                # Accessible base reset & modal scroll lock
│   │   ├── global.css               # Focus styles, visually-hidden utility, drawer @starting-style transitions
│   │   └── layout.css               # Shared section bands and responsive grids
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── eslint.config.js
├── README.md
└── CONTENT-CHECKLIST.md
```

---

## Updating Content & Assets

All structured website content lives in `src/data/`:

| What to update | File |
| --- | --- |
| Brand statement, target audiences, navigation, contact email/phone/WhatsApp, mission/vision/values, `levosys.si` verification flag | `src/data/siteContent.js` |
| Six service descriptions and problem statements | `src/data/services.js` |
| Delivery approach & confirmed technology stack slots | `src/data/capabilities.js` |
| Five projects, case-study fields (`context`, `challenge`, `contribution`, `solution`, `technologies`, `images`, `verifiedOutcomes`), public URLs | `src/data/projects.js` |
| Three team member profiles (`isPublished`, `name`, `role`, `bio`, `photo`, `photoAlt`, `profileUrl`) | `src/data/team.js` |
| Brand colours, typography, spacing, shadows & motion tokens | `src/styles/tokens.css` |

### Replacing the Provisional Logo & Brand Colours

1. Add the official vector `.svg` or transparent `.png` logo to `src/assets/brand/`.
2. Update the image import in `src/components/layout/BrandMark.jsx` and `src/pages/AboutPage.jsx` (and replace `public/favicon.svg` if desired).
3. Update colour values in `src/styles/tokens.css` once the official hex sheet is confirmed.

### Replacing the Provisional 3D Hero

The current home-page hero renders a provisional, modular Three.js composition (**"Ascending Precision"**) inspired by the uploaded `LS` monogram geometry.

1. Place your hero reference image, video, or notes in `src/assets/hero-reference/`.
2. Update `src/components/hero/HeroScene3D.jsx` to match the approved concept (preserve WebGL context-loss handling, `paused` support, off-screen pausing, and `.dispose()` cleanup).
3. Update `src/components/hero/HeroFallback.jsx` so users with `prefers-reduced-motion: reduce`, disabled WebGL, save-data mode, low-power devices, or WebGL errors continue to see a cohesive static visual.

### Enabling the Supplied Domain (`levosys.si`)

Per SRS FR-11, `levosys.si` is stored verbatim in `src/data/siteContent.js` with `domainVerified: false`. Once ownership, exact spelling, and DNS configuration are confirmed:

1. Set `domainVerified: true` in `src/data/siteContent.js`.
2. Add the verified `<meta property="og:url" content="https://levosys.si/" />` and canonical `<link rel="canonical" ...>` tag in `index.html`.

### Contact Flow Note

The Contact page pairs **direct functional contact links** (`mailto:levosys215@gmail.com`, `tel:+94786055054`, and `https://wa.me/94786055054`) with a validated **WhatsApp enquiry form** that formats the visitor’s answers and opens `https://wa.me/94786055054?text=...` directly (with copy-message and `mailto:` fallbacks). No backend database or secret API keys are used—visitors review and send the message from their own WhatsApp app.

---

## Static Hosting & Deployment

This app builds into pure static files inside `dist/`. Because it uses `BrowserRouter`, configure your host to rewrite unknown paths to `index.html` (preserving deep links like `/projects/autonest` and showing the React 404 route inside the app):

- **Cloudflare Pages:** Automatic SPA fallback when no root `404.html` overrides it (build command: `npm run build`, output directory: `dist`).
- **Netlify:** Add `public/_redirects` containing `/* /index.html 200`.
- **Vercel:** Add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.
- **Nginx / Apache:** Route unmatched paths via `try_files $uri $uri/ /index.html;`.

Serve the production site over **HTTPS**.
