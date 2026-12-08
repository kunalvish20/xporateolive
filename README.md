# Xporategrowth — React V5 — Lime & Forest Edition

V5 recolours the complete V4 React frontend with the supplied lime, forest, cream and white palette and replaces the visible agency wordmark. The V3 buyer journey geometry, timing and all menu interactions are retained. All ten homepage sections and V2 desktop/mobile navigation are retained. No backend, account, or environment variables are required.

## Start locally (Windows / macOS / Linux)

Install Node.js 22 LTS (or a compatible version >=20.19). Extract this ZIP, open the `xporategrowth-react` folder in VS Code, and run these commands from the folder containing `package.json`:

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Do not open `index.html` directly or use Live Server for this React source project.

For deployment:

```sh
npm run build
npm run preview
```

Publish the generated `dist/` directory with a static host such as Vercel or Netlify. Vite uses a root-path deployment by default. The ZIP includes all source code and existing local fallback assets, not installed npm dependencies or a generated lockfile. `npm install` creates the lockfile.

## Source structure

- `src/App.jsx`: section order and interaction lifecycle.
- `src/components/BuyerJourney.jsx`: new scroll-driven sequence, data and timing.
- `src/components/buyerJourney.css`: sticky layout, background, timeline, dot bars, mobile and reduced-motion layout.
- `src/components/Header.jsx`, `MobileMenu.jsx`, `MenuScrim.jsx`: retained V2 mega menus.
- `src/components/Hero.jsx`, `Statement.jsx`, `Offer.jsx`, `Services.jsx`, `Results.jsx`, `ClientLogos.jsx`, `BuyerTest.jsx`, `FAQ.jsx`, `Footer.jsx`: retained section components.
- `src/components/AuditDialog.jsx`: demo form.
- `src/siteInteractions.js`: V2 menu, video, FAQ and reveal behavior with cleanup on unmount.
- `src/style.css`: lime and forest theme, responsive base styles, semantic colour tokens.
- `public/assets/`: local fallback assets from V2.

## Animation sequence

The buyer journey stays pinned below the navigation during scroll. Progress is reversible. It starts white, moves through cream to lime, reveals six forest-green dotted supplier rows, hides their labels as the bars merge at the bottom, fills the unified forest-green bar left to right, and reveals the final message plus white "Your team closes" block. Mobile uses a compact responsive layout. Reduced-motion users see the final state without the long sticky scroll.

## Palette and media

- Lime `#C7F168`; forest green `#043F2E`; cream `#EEF2E3`; white `#FFFFFF`.
- Hero and service films use CSS forest-green colour grading; the original remote media files are not modified. Case-study photos and client logos retain their original identity.
- Original external fonts, films, images and links remain subject to their availability. Local fallback assets are included. The buyer test is a frontend-only demonstration. Use appropriately licensed brand assets before publishing.
- Source project only: install npm dependencies locally. No backend or environment variables required.

## Rebrand and publishing notes

The original reference agency's case-study copy, client logos and external links remain as reference content by request; these are not verified Xporategrowth clients or achievements. Replace or label them appropriately before publishing. The original agency's legal registration, founder and email were removed; the contact CTA opens the demo buyer test instead. External media may still contain embedded reference branding. No new business contact details have been invented.

## V5 checks

All 17 source modules transpile. Chromium smoke tests use the available local React runtime with external assets blocked; desktop service mega menu, mobile menu, buyer journey background and responsive overflow checks passed with no uncaught page errors. Actual npm installation, Vite production build, and remote video playback are not verified.
