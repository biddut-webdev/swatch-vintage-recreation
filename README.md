# SwatchVintage assessment demo

Independent React + TypeScript recreation of the publicly reachable page at https://swatchvintage.nl/pages/used-swatches. This is an assessment demo only; it is not affiliated with Swatch or the reference store. No real commerce, account, subscription, or API actions are performed.

## Run locally

```sh
npm install
npm run dev
npm run build
```

Search, wishlist, cart, and mobile navigation are local mock interactions. Product and editorial images currently reference public SwatchVintage CDN URLs; replace with assets whose use is permitted before redistribution/deployment. The layout and content were informed by accessible page text, not a captured browser screenshot. Browser screenshot measurements, full-page comparison, checkout behavior, and any inaccessible/deferred content remain unverified.

## Responsive implementation

Fluid content sizing, 5/4/3/2-column product layouts, tablet navigation drawer, mobile drawer, square contained product imagery, compact footer columns, touch-sized card controls, overflow safeguards, and reduced-motion/focus-visible styles are defined in `src/App.css`. Target viewport widths are 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, and 1920px. They have **not** been visually/browser tested in this environment. `npm run build` and `npm run lint` pass. The dev server was started for a local availability check, but this session has no browser automation or executable available for visual or interaction verification.
