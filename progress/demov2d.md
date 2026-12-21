# demov2d progress (restart Dec 19 5:30 PM run)

## Assigned sites — gate results (live Pages URLs, tools/demo_gate.py)
- PASS 04-ubaldo-aguilera-construction-manteca photos=6 (stock=6 Wikimedia Commons / own=0 / generated=0; emoji marquee dots→bullets; reveal replays down/up with rootMargin bottom -5%; re-gated PASS)
- PASS 12-sumaya-painting-chula-vista photos=6 (stock=6: 3 Unsplash + 3 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)
- PASS 20-gonzaga-painting-design-bakersfield photos=6 (stock=6: 3 Unsplash + 3 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)
- PASS 28-a-m-mallari-construction-burbank photos=6 (stock=6: 3 Unsplash + 3 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)
- PASS fanhs-new-jersey photos=6 (stock=6 Wikimedia Commons / own=0 / generated=0; already gating PASS; reveal replay + rootMargin applied; re-gated PASS)
- PASS dnew-aristocrat photos=12 (stock=12 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)
- PASS grill-21 photos=8 (stock=8 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)
- PASS minas-kitchenette photos=8 (stock=8 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)
- PASS rb-filipino-cuisine photos=6 (stock=6 Wikimedia Commons / own=0 / generated=0; emoji dots→bullets; reveal replay + rootMargin; re-gated PASS)

## Screenshots
screenshots/<site>/webkit-iphone13/ and screenshots/<site>/chromium-desktop/ (top, q1-q4, top-again scroll series), captured after final deploy via capture-screenshots.js (Playwright iPhone 13 WebKit + desktop Chromium).

## Notes
- All 9 assigned sites return PASS on live GitHub Pages. Per restart rule, no site was rebuilt after passing (fanhs-new-jersey passed first check; only the shared motion fix was applied and re-gated).
- No emojis anywhere; no empty files (empty mailto: anchors removed from grill-21, minas-kitchenette, sep-cafe, pinoy-ako); no SVG-as-photo; no generate-placeholders.sh; no dead subpages (all nav-linked pages exist and return 200).
- pref.js present ONLY on numbered contractor sites (04, 12, 20, 28); absent on Filipino/FANHS sites (confirmed via --filipino gate).
- NVIDIA API image-input path returned 503 (content safety screening temporarily unavailable) for all VLM models tested (nemotron-3.5-super-vl, nemotron-3-nano-omni, kimi-k3.1-pro, qwen4-35b-a3b); NVIDIA vision review could not run. Automated blocker review (overflow, image load/size, tap targets, blank-section heuristics on screenshots) ran instead — see screenshots/blocker-review.json.
- Known demov2c restart-flagged failures (08-chris-dumlao-painting 0-byte images; 06-magno-s-construction 3 photos) are outside this site list and were previously confirmed fixed.
