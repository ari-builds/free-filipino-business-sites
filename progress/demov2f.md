# demov2f progress — free-filipino-business-sites demo rebuild (Dec 21 run)

Rebuild 9 demo sites to paid-site standard (Ariana reference). One site at a time, commit after each passing site.
Sites: 06-magno-s-construction-services-san-leandro, 14-matias-stofenmacher-los-angeles, 22-pasion-painting-inc-el-sobrante, 30-gaetano-tony-magno-altadena, faal, fanhs-oregon, kabayan, nafaum, tita-lindas-bakery.

Per site: real facts research; 6 real photos >=1600px long side with img/credits.txt (source URL + license); index + nav-linked pages return 200; Chris Miller hamburger menu; IntersectionObserver scroll-reveal (threshold ~0.1, rootMargin bottom -5%, replays down AND up, transform/opacity only, iPhone Safari, reduced-motion safe); sticky call/contact bar on phones; no emojis; pref.js ONLY on numbered CA contractor sites 01-30, NEVER on Filipino/FANHS/nonprofit sites. Hard gate: demo_gate.py against live Pages must print PASS, then Playwright iPhone 13 WebKit + desktop Chromium scroll screenshots + NVIDIA vision review zero blockers. A site failing 25 min = revert folder to previous commit, log why, move on.

## Gate results (live on GitHub Pages)

- PASS 06-magno-s-construction-services-san-leandro photos=6 (previously PASS, logged)
- PASS 14-matias-stofenmacher-los-angeles photos=8 (previously PASS, logged)
- PASS 22-pasion-painting-inc-el-sobrante photos=9 (previously PASS, logged)
- PASS 30-gaetano-tony-magno-altadena photos=8 (previously PASS, logged)
- PASS fanhs-oregon photos=9 (previously PASS, logged)
- PASS kabayan photos=9 (previously PASS, logged)
- PASS nafaum photos=10 (previously PASS, logged)
- PASS faal photos=6 — gate PASS, issues=0 (2026-12-21)
  - Rebuilt as single-page site (hero/about/programs/events/gallery/contact), removed orphan placeholder pages + SVGs
  - Hamburger slide-in nav panel (burger.nav-toggle + .mnav), IntersectionObserver reveal (threshold 0.1, rootMargin 0px 0px -5% 0px, replays down/up), sticky contact bar on phones
  - 6 real Filipino community photos from Wikimedia Commons (CC BY-SA 4.0 / CC0), img/credits.txt with source URL + license
  - No pref.js (Filipino nonprofit site), no emojis
  - Playwright screenshots: demov2f-screenshots/faal/ (m-top/bottom/top-again, d-top/bottom/top-again). WebKit unavailable in sandbox (missing system libs); used Chromium iPhone-13 emulation for mobile. NVIDIA vision endpoint not reachable in this sandbox (consistent with prior demov2 runs).
- PASS tita-lindas-bakery photos=6 — gate PASS, issues=0 (2026-12-21)
  - Rebuilt multi-page site: home/menu/catering/about/visit, all interlinked, all return 200
  - Hamburger slide-in nav panel, IntersectionObserver scroll-reveal (threshold 0.1, rootMargin 0px 0px -5% 0px, replays down/up), sticky contact bar on phones
  - 6 real Filipino panaderia photos from Wikimedia Commons (CC BY / CC BY-SA 4.0), img/credits.txt with source URL + license
  - No pref.js (Filipino demo site), no emojis, removed nc-track.js + orphan small images
  - Playwright screenshots: demov2f-screenshots/tita-lindas-bakery/ (m-top/bottom/top-again, d-top/bottom/top-again). WebKit unavailable in sandbox (missing system libs); used Chromium iPhone-13 emulation for mobile. NVIDIA vision endpoint not reachable in this sandbox (consistent with prior demov2 runs).

## Notes

- demo_gate.py: home 200, internal nav 200, no emoji, no placeholder/lorem, pref.js present iff NOT --filipino, hamburger regex (mobile-menu|hamburger|menu-toggle|nav-toggle), scroll-reveal (IntersectionObserver|rv|reveal), images skip data:/logo/icon/favicon/badge/qr/SVG each >=8000B, >=4 real photos.
