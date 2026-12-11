# Enactus SFU — Website Refresh (mockup)

Static HTML/CSS/JS mockup of the Enactus SFU website revamp, built from the "V2" Figma section.

**Live site:** https://enactus-refresh.vercel.app

**Pages:** Home (`index.html`), About, Projects, Events, Competitions.

**Branches:** `staging` is where changes are previewed first; `main` is production. Earlier design views (1 and 2) were removed and live on in git history.

## Run locally
No build step. From this folder:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173.

## Files
- `styles.css` — shared colour tokens and base reset
- `styles-v3.css` — page styles (scoped under `.v3`); spacing/sizes mirror the Figma auto layout at the 1920px frame width
- `partials.js` — shared top nav and footer
- `assets/` — images and icons exported from Figma
