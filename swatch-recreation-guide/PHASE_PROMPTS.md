# Short prompts and timeboxes
## 0–10 min — reference and skeleton
Read REFERENCE_NOTES.md and the reference-inspection skill. Capture desktop/mobile, identify visible sections and interactions, measure high-impact styles. Produce a compact plan; scaffold existing or Vite React project. Stop guessing when evidence is missing; request screenshots rather than inventing layout.
## 10–30 min — desktop first
Implement observed page section order using independent components. Match first-fold geometry, typography, images, colors and footer. Use reference tokens, not generic design. Keep permitted assets local; no real Shopify integration. Run dev server and inspect at 1440x900.
## 30–40 min — mobile and interactions
Match mobile reference at 390x844 and also check 360px and tablet. Implement actual visible menu, search, cart/wishlist and any main-content controls that were observed, with React state and mock data. No fake form submission or real transactions. Test keyboard and Escape on overlays.
## 40–50 min — compare/fix
Capture reference and local with matching viewport, zoom, scroll and UI state. Compare first fold and full page. Fix in order: overall geometry, typography, asset crop, gaps and mobile overflow, interaction states. Run production build. Write known limits and test results in README.
## 50–60 min — delivery
Stop extras. Push code to your GitHub repository and deploy to Vercel using Vite preset/build `npm run build`/output `dist`. Use the deployed path that actually works. Open links logged out; fix blocker only. Prepare two links; submit through the original channel. No automatic external submission.
