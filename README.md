# Enactus SFU — Website Refresh (mockup)

Static HTML/CSS/JS mockup of the Enactus SFU website revamp, built from the "V2" Figma section.

**Pages:** Home (`index.html`), About, Projects, Events, Competitions.
**Views:** the bar at the bottom of every page switches between View 1, View 2 and View 3 (View 3 is the latest design). The choice is remembered across pages.

**Branches:** `staging` keeps all three views and the view switcher. `main` shows View 3 only (no switcher).

## Run locally
No build step. From this folder:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173.

## Files
- `styles.css` — View 1 and View 2 styles; spacing/sizes mirror the Figma auto layout at the 1920px frame width
- `styles-v3.css` — View 3 styles, scoped under `.v3`
- `partials.js` — shared top nav, footer and the view switcher
- `assets/` — images and icons exported from Figma
