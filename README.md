# Enactus SFU — Website Refresh (mockup)

Static HTML/CSS/JS mockup of the Enactus SFU website revamp, built from the "V2" Figma section.

**Pages:** Home (`index.html`), About, Projects, Events.
**Views:** the bar at the bottom of every page switches between View 1 and View 2 (View 2 swaps the About page's team section to the tabbed layout). The choice is remembered across pages.

## Run locally
No build step. From this folder:

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173.

## Files
- `styles.css` — all styles; spacing/sizes mirror the Figma auto layout at the 1920px frame width
- `partials.js` — shared top nav, footer and the view switcher
- `assets/` — images and icons exported from Figma
