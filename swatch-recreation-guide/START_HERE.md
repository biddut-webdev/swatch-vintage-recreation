# Start here — SwatchVintage 60-minute assessment
Read GUIDE.docx first. This kit is guidance and tools, not a finished clone. AI tools are explicitly allowed. Start the timer when the employer says so; don't assume prebuilding is allowed.

## Setup
Use your existing working frontend if present. Otherwise (Node.js 22.12+ or newer supported LTS):
```sh
npm create vite@latest swatch-replica -- --template react-ts
cd swatch-replica
npm install
npm run dev -- --port 5173
```
Copy this entire `swatch-recreation-guide` folder to the project root. Copy the three folders inside `skills/` to `.agents/skills/` for Antigravity (merge; don't overwrite). For Claude Code use `.claude/skills/`; for Codex use `.agents/skills/`. If skills are not discovered, ask the agent to read the three files directly in this guide folder. Open the actual app root. Paste MASTER_PROMPT.md. Do not install extra UI packages just because an agent suggests them.

## Capture the reference (choose ONE method)
- Fastest: Antigravity browser or Chrome DevTools device toolbar. At 100% zoom, use 1440x900 and 390x844. Capture first fold and full page; inspect all sections and hover/menu/search states. Save screenshots under `swatch-recreation-guide/captures/` using names `reference-desktop.png`, `reference-desktop-full.png`, `reference-mobile.png`, `reference-mobile-full.png`. If blocked use manually supplied screenshots; no bypass.
- Optional Playwright helper if available: from app root `npm install -D playwright` then `npx playwright install chromium` (skip if already installed; don't spend more than 2–3 minutes). Run `node swatch-recreation-guide/tools/capture.mjs reference https://swatchvintage.nl/pages/used-swatches`. Start local app and run `node swatch-recreation-guide/tools/capture.mjs local http://localhost:5173/`. Use actual local port and route. Open `swatch-recreation-guide/compare.html` in browser for side-by-side evidence. Capture helper does not close consent banners; match states manually if needed. Do not include private captures in public repo.

## Finish
Use PHASE_PROMPTS.md only as needed. Keep a 10-minute deployment buffer. Run `npm run build`. Push source to your own repo and deploy with Vercel (Vite preset, dist). Check both URLs logged out. Submit links through original assessment channel; destination not supplied. No real commerce, identity collection or API calls. Put an assessment demo notice and no affiliation in README, and a discreet demo notice on deployed page; use only permitted assets. Keep reference material local; add `swatch-recreation-guide/captures/` to .gitignore. Never claim copied source or screenshots as your implementation.
