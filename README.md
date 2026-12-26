# Leoben Landing (web)

React + Vite site built from `agents/agent.md`, styled per `agents/Design.md`, with content and tools ported from the Leoben Landing artifact.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm test         # date check rules
```

## Pages
- `/` (`index.html`, `src/landing.jsx`): the "Why Austria" landing page. Copy, figures and sources are in `src/data/whyAustria.js`; the universities are in `src/data/universities.js`. Recheck every figure each January and update `CHECKED`.
- `/leoben.html`, `/tu-graz.html`, `/tu-wien.html`, `/uni-vienna.html`, `/jku-linz.html` (`src/university.jsx`): one inner page per university. Application dates move every year: update both `src/data/universities.js` and `src/data/applicationWindows.js`, which feeds the "Check your dates" section.
- `/guide.html` (`src/main.jsx`): the Leoben guide. Old links such as `/#funds` redirect here from `index.html`.

## Structure
- `src/data/` – all copy and figures (`content.js`, `templates.js`). Edit numbers here; `LAST_VERIFIED` shows in the footer.
- `src/utils/calc.js` – pure timeline and funds maths (no React).
- `src/components/` – one file per section. Every file is under 400 lines.

## Assumptions and open decisions
1. **Static site only.** Vite + React, no backend or database. `npm run build` produces plain files in `dist/` that any static host can serve.
2. **Hero photo.** `src/images/hero.webp` is the served photo, compressed from `src/images/hero.jpg`, a resized copy (2000px high) of `src/images/leyre-x5icsOgc7Lw-unsplash.jpg` (Vienna, by Leyre on Unsplash). It is credited in `Footer.jsx`.
3. **Font.** PP Neue Montreal needs a licence, so Inter substitutes (Design.md allows this).
4. **No email sign-up.** It was removed because a static site has nowhere to store addresses. The checklist saves to the browser's localStorage only.
5. **UI catalogue** (github.com/Danil0v3s/ui-catalogue): I didn't use it, because Design.md already sets the full style.
6. **Visitor count.** `@vercel/analytics` (in `src/main.jsx`) reports visits to Vercel Web Analytics, a hosted, cookie-free service. It only counts on Vercel hosting, with Analytics enabled in the project dashboard and the site redeployed afterwards. Numbers appear in the project's Analytics tab.

## Conflicts flagged (Rule 7)
- **Design.md says the amber button uses Warm Cream text.** Cream on #ffb442 is about 1.5:1 contrast and fails WCAG, so I used Espresso text instead.
- **Design.md allows one accent colour.** The timeline status therefore uses Cream outline / Amber outline / Amber fill plus a text label, not green/orange/red.
