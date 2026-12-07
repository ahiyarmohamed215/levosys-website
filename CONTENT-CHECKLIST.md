# Levosys Website — Pre-Launch Content & Approval Checklist

Track every pending asset, approval, and verification item below before publishing to production. No unverified facts, fabricated team profiles, unapproved screenshots, or ranking claims have been placed into the site.

---

## 1. Brand Assets & Visual Direction

- [ ] **Official vector / transparent logo:** Currently using the uploaded square raster JPG (`src/assets/brand/levosys-logo.jpg`, `1024 × 1001`). Supply a vector `.svg` and/or transparent `.png` (plus a light-background variant, if available).
- [ ] **Official brand colour reference:** Current palette tokens in `src/styles/tokens.css` are sampled directly from the uploaded JPG (`#06142F`, `#091E49`, `#0A1B47`, `#2676B5`, `#2A71B1`, `#3280BE`, `#81B3D8`, `#BDD3EA`, `#D0E2EE`, `#FEFEFE`) plus provisional supporting accents. Confirm or update with exact official hex values.
- [ ] **Final favicon & app icons:** Replace provisional `public/favicon.svg` if an official vector monogram file is supplied, and optionally add `apple-touch-icon.png` (`180×180`).
- [ ] **Open Graph social share image (`og:image`):** Create and add an approved `1200 × 630` preview image in `public/` and reference it in `index.html`.
- [ ] **3D Hero sample / reference:** Upload the hero visual reference into `src/assets/hero-reference/` and approve final 3D scene composition, movement, and fallback in `src/components/hero/HeroScene3D.jsx` and `HeroFallback.jsx`.

---

## 2. Company Copy & Capabilities

- [ ] **Final review of core messaging:** Confirm polished copy across Home, About, Services, Capabilities, Team, and Contact aligns with Levosys voice (core statement preserved verbatim: *"We help businesses grow and operate smarter, faster and better through technology."*).
- [ ] **Mission, vision & values (optional — About page):** Populate `siteContent.about.mission`, `vision`, and `values` in `src/data/siteContent.js` only if Levosys approves statements. Currently omitted from the UI.
- [ ] **Confirmed technology stack (Capabilities page & Home marquee):** Populate `src/data/capabilities.js` and expand `src/data/marquee.js` with additional verified backend, database, mobile, or hosting technologies approved by Levosys.
- [ ] **Verified client reviews (optional — Home page):** Add genuine, permission-approved quotes from real clients (e.g. AutoNest, Intense Clothing, BookLocate, Salty Waves Weligama, Bajaj House Weligama) inside `src/data/testimonials.js` with `isVerified: true`. Never publish fabricated reviews or fake ratings.

---

## 3. Team Section (3 Confirmed People — Intentionally Photo-Free / Name-Free)

Per owner direction, the three-person team is presented through three shared collective focus cards (`01` Strategy & Business Discovery, `02` Architecture & Engineering, `03` Experience & Delivery) with **no personal names or portraits**.

- [ ] *(Optional future update)* If team members later choose to display individual profiles, edit `src/data/team.js`, add approved portraits into `src/assets/team/`, and set `isPublished: true`. **Never publish fictional names or stock photos.**

---

## 4. Project Portfolio Approvals & Extended Case Studies

Edit `src/data/projects.js` and place approved screenshots in `src/assets/projects/`. Confirm **written client permission** where required before publishing client names, logos, or screenshots.

- [ ] **AutoNest** (`slug: autonest`)
  - [ ] Confirm permission to feature publicly.
  - [ ] Verify `https://autonest.lk` is the intended live public URL.
  - [ ] Optional: add approved `context`, `challenge`, `contribution`, `solution`, `technologies`, `images`, and `verifiedOutcomes`.
- [ ] **Intense Clothing** (`slug: intense-clothing`)
  - [ ] Confirm permission to feature publicly.
  - [ ] Verify `https://intenseclothing.lk` is the intended live public URL.
  - [ ] Optional: add approved extended case-study fields & screenshots.
- [ ] **BookLocate** (`slug: booklocate`)
  - [ ] Confirm permission to feature publicly.
  - [ ] Verify `https://booklocate.lk` is the intended live public URL.
  - [ ] Optional: add approved extended case-study fields & screenshots.
- [ ] **Salty Waves Weligama** (`slug: salty-waves-weligama`)
  - [ ] Confirm permission to feature publicly.
  - [ ] Provide verified public URL (currently `null` — not guessed).
  - [ ] Optional: add approved extended case-study fields & screenshots.
- [ ] **Bajaj House Weligama** (`slug: bajaj-house-weligama`)
  - [ ] Confirm exact company name, permission to feature publicly, and approved public wording.
  - [ ] **Reminder:** Do **not** add market-leader or ranking claims (e.g. "leading distributor") unless backed by approved evidence.
  - [ ] Provide public URL only if applicable (currently `null`).
  - [ ] Optional: add approved, non-confidential ERP case-study fields & sanitised screenshots.

---

## 5. Contact Information, Domain & Hosting

- [x] **Verify domain spelling & ownership (`levosys.si`):** Confirmed live on Vercel (`domainVerified: true` in `src/data/siteContent.js`, dynamic `canonical` / `og:url` in `index.html` & `PageMeta.jsx`, plus `public/robots.txt` and `public/sitemap.xml`).
- [ ] **Confirm active inbox:** Verify `levosys215@gmail.com` is monitored for incoming business enquiries.
- [ ] **Confirm telephone & WhatsApp:** Verify `+94 78 605 5054` (`+94786055054` / `https://wa.me/94786055054`) accepts both voice calls and WhatsApp messages.
- [x] **Office address:** Added `47/10, Borala Road, Weligama, Sri Lanka` in `src/data/siteContent.js` (displayed in the footer and Contact page; `levosys.si` hidden from visible UI while remaining active in SEO tags, `robots.txt`, and `sitemap.xml`).
- [x] **Social links:** Added TikTok, Facebook, Instagram, and LinkedIn links in `src/data/siteContent.js` (rendered as icon buttons in the footer).
- [x] **WhatsApp enquiry form:** Quick validated brief added on `/contact` opening pre-filled messages directly via `https://wa.me/94786055054?text=...` (with copy & `mailto:` fallbacks, no backend or secret keys required).
- [ ] *(Optional)* Decide later if you also want an automated server/API email form delivery provider.
- [ ] **Review Privacy Policy (`/privacy`) & Terms & Conditions (`/terms`):** Confirm `legalMeta` details in `src/data/legal.js` (formal entity name/registration status, governing law, `lastUpdated` date), obtain legal review if required (e.g. Sri Lanka PDPA), and flip `isDraftNoticeVisible: false` once approved.
- [ ] **Review FAQ answers (`/faq`):** Confirm wording in `src/data/faq.js` (especially support/response timing expectations) matches your real team policy.
- [ ] **Hosting & HTTPS setup:** Confirm static hosting provider (Cloudflare Pages, Netlify, Vercel, or custom server), configure SPA fallback routing (`index.html`), and verify SSL/HTTPS before launch.
