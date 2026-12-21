# demov2b progress — free-filipino-business-sites demo rebuild (Dec 21 run)

Rebuild these demo sites to the paid-site standard (Ariana references): grand-ascension-preview, blumer-homes-preview, netclicksbyari.tech typography/CTA, chris-miller-brick-paving hamburger menu. One site at a time; commit after each passing site.

Method per restart (Dec 19 5:30 PM): all 10 assigned sites already pushed to origin/main. Ran tools/demo_gate.py on each live Pages URL; do not rebuild a site that PASSES. --filipino flag used for every site not starting with a number (no pref.js allowed on those). pref.js REQUIRED only on numbered 01-30 contractor sites.

## Assigned sites — gate results (live Pages URLs, tools/demo_gate.py)

- PASS 02-anastacio-matias-cruz-dba-tacmat-electrical-servic-los-angeles photos=6 (already pushed, not rebuilt; pref.js present)
- PASS 10-matias-team-communications-llc-dba-matias-drilling-fontana photos=6 (already pushed, not rebuilt; pref.js present)
- PASS 18-matias-custom-painting-los-angeles photos=7 (already pushed, not rebuilt; pref.js present)
- PASS 26-matias-tacen-thousand-oaks photos=7 (already pushed, not rebuilt; pref.js present)
- PASS claritas photos=8 (already pushed, not rebuilt; no pref.js)
- PASS fanhs-metro-ny photos=7 (already pushed, not rebuilt; no pref.js)
- PASS fanhs-seattle photos=6 (already pushed, not rebuilt; no pref.js)
- PASS mang-bertos-auto photos=6 (already pushed, not rebuilt; no pref.js)
- PASS pinoy-ako photos=7 (already pushed, not rebuilt; no pref.js)
- PASS us-lumber photos=10 (rebuilt: WebP q82 photos >=1600px, img/credits.txt, hamburger/nav-toggle menu, IntersectionObserver reveal, sticky call bar, no emoji, no pref.js) — gate PASS on live Pages; Playwright iPhone 13 WebKit + desktop Chromium screenshots OK; vision NO_BLOCKERS -> PASS (OpenRouter fallback; NVIDIA endpoint 503)

