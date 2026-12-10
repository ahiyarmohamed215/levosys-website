# Levosys Website — Pre-Launch Content & Approval Checklist

Track every pending asset, approval, and verification item below. No fabricated metrics, fictional team profiles, unapproved screenshots, fake client reviews, or ranking claims have been placed into the site.

---

## 1. Brand Assets & Visual Direction

- [x] **Logo (approved as-is for launch):** Using the uploaded square raster monogram (`src/assets/brand/levosys-logo.jpg`, `1024 × 1001`). *(Optional future upgrade: add a transparent `.svg`/`.png` if ever produced.)*
- [x] **Brand colour palette (approved as-is):** Palette tokens in `src/styles/tokens.css` derived from the uploaded LS logo plus supporting accents.
- [x] **Favicon (`public/favicon.svg`):** Approved as-is for launch.
- [x] **3D Hero scene & fallback (approved as-is):** Modular hero (`src/components/hero/HeroScene3D.jsx` and `HeroFallback.jsx`) rendering the interactive Three.js WebGL scene on desktop (`>= 60rem`) and the crisp isometric 3D SVG inside a minimalist full-window (`100dvh`) mobile hero (`< 60rem`).
- [ ] *(Optional future upgrade)* **Open Graph social share image (`og:image`):** Add a custom `1200 × 630` preview image in `public/` and reference it in `index.html` if you want a custom graphic when sharing links.

---

## 2. Company Copy & Capabilities

- [x] **Core messaging:** Confirmed and preserved verbatim (*"We help businesses grow and operate smarter, faster and better through technology."*).
- [x] **Mission, vision & values (About page):** Added to `siteContent.about` in `src/data/siteContent.js`, aligned with the Levosys About story.
- [x] **Confirmed technology stack (Capabilities page & Home marquee):** Populated all 4 categories in `src/data/capabilities.js` and synchronised `src/data/marquee.js` with the owner-confirmed technologies.
- [x] **Client reviews (Home page):** Confirmed no public client reviews for now (`verifiedTestimonials = []` in `src/data/testimonials.js`); the 4 honest customer Q&A cards remain active. *(Can be populated later only with genuine, permission-approved quotes.)*

---

## 3. Team Section (3 Confirmed People — Intentionally Photo-Free / Name-Free)

Per owner direction, the three-person team is presented through three shared collective focus cards (`01` Strategy & Business Discovery, `02` Architecture & Engineering, `03` Experience & Delivery) with **no personal names or portraits**.

- [ ] *(Optional future update)* If team members later choose to display individual profiles, edit `src/data/team.js`, add approved portraits into `src/assets/team/`, and set `isPublished: true`. **Never publish fictional names or stock photos.**

---

## 4. Project Portfolio Approvals & Extended Case Studies

Public display and URLs approved by the owner (`publicationApprovalPending: false` in `src/data/projects.js`). Screenshots are intentionally withheld from public pages and noted as **available upon enquiry**.

- [x] **AutoNest** (`slug: autonest`) — Public display approved; URL verified: `https://autonest.lk`; owner-approved overview/challenge notes added.
- [x] **Intense Clothing** (`slug: intense-clothing`) — Public display approved; URL verified: `https://intenseclothing.lk`; owner-approved overview/challenge notes added.
- [x] **BookLocate** (`slug: booklocate`) — Public display approved; URL verified: `https://booklocate.lk`; owner-approved overview/challenge notes added.
- [x] **Salty Waves Weligama** (`slug: salty-waves-weligama`) — Public display approved; URL added: `https://saltywavesweligama.com`; owner-approved overview/challenge notes added.
- [x] **Bajaj House Weligama** (`slug: bajaj-house-weligama`) — Public display approved; marked as a **private internal ERP (no public URL)**; owner-approved non-confidential overview/challenge notes added *(no market-leader or ranking claims)*.
- [ ] *(Optional future upgrade)* Add per-project `technologies`, verified numeric outcomes, or approved screenshots into `src/data/projects.js` and `src/assets/projects/` if desired later.

---

## 5. Contact Information, Legal, Domain & Hosting

- [x] **Domain spelling & ownership (`levosys.si`):** Confirmed live on Vercel (`domainVerified: true` in `src/data/siteContent.js`, dynamic `canonical` / `og:url` in `index.html` & `PageMeta.jsx`, plus `public/robots.txt` and `public/sitemap.xml`).
- [x] **Active email inbox:** Confirmed `levosys215@gmail.com` is active and monitored.
- [x] **Active telephone & WhatsApp:** Confirmed `+94 78 605 5054` (`+94786055054` / `https://wa.me/94786055054`) accepts both calls and WhatsApp messages.
- [x] **Office address:** Added `47/10, Borala Road, Weligama, Sri Lanka` in Footer and Contact page (`levosys.si` stays hidden from visible UI while active in SEO metadata).
- [x] **Working hours:** Added Mon–Thu & Sat (`9:00 AM – 11:00 PM`), Friday (`9:00 AM – 11:00 AM & 2:00 PM – 11:00 PM`), Sunday (`Closed`) to Contact, Footer, and FAQ.
- [x] **Social links:** Added TikTok, Facebook, Instagram, and LinkedIn icon buttons in Footer.
- [x] **WhatsApp enquiry form:** Quick validated brief on `/contact` opening pre-filled messages via `https://wa.me/94786055054?text=...` (with copy & `mailto:` fallbacks).
- [x] **Legal entity & Terms updates:** Confirmed entity name stays `Levosys`, removed governing-law clause from `/terms`, added `saltywavesweligama.com` to portfolio link note, and updated `lastUpdated` to `10 December 2026` in `src/data/legal.js`.
- [x] **Draft info banner on `/privacy` & `/terms`:** Hidden on both pages (`legalMeta.isDraftNoticeVisible: false` in `src/data/legal.js`).
- [x] **Hosting, HTTPS & SPA fallback routing:** Deployed on Vercel with `vercel.json` rewriting routes to `/index.html`.
