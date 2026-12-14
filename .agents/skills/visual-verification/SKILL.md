---
name: visual-verification
description: Compare reference and local screenshots at matched viewport sizes, verify interactions, run build and prepare truthful delivery evidence.
---
Read CHECKLIST.md. Capture same viewport and UI state at desktop and mobile, then compare first fold and full page side by side. Check dimensions, spacing, text wrap, colors, image crop, header/footer alignment and responsive behavior. Fix largest differences first, rerender and compare. Test all observed controls, keyboard, overflow, broken images and console. Do not infer success from screenshots alone. Run npm run build; record actual results. Keep final 10 minutes for user-approved GitHub/Vercel delivery and incognito link tests. No automatic submission. Never invent a similarity score; report unverified parts.
