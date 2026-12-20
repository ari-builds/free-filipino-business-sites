# demov2g progress log (restart Dec 19 5:30 PM run, closed out Dec 20)

All 9 assigned sites were already rebuilt and pushed in the earlier part of this
run; per the restart instructions they were gated first, not rebuilt.

## Gate + screenshot/vision results (all live on Pages)

- PASS 07-matias-flooring-services-inc-fresno photos=8 (own 0 / Commons stock 8) — gate PASS, vision PASS
- PASS 15-magno-painting-inc-oakland photos=8 (own 0 / Commons stock 8) — gate PASS, vision PASS
- PASS 23-jonathan-pascua-monterey-park photos=8 (own 0 / Commons stock 8) — gate PASS, vision PASS
- PASS barrio-fiesta photos=10 (own 0 / Commons stock 10) — gate PASS, vision PASS
- PASS fanhs-central-coast photos=8 (Commons/archival stock 8) — gate PASS, vision PASS
- PASS fanhs-sacramento-delta photos=9 (Commons/archival stock 9) — gate PASS, vision PASS
- PASS karilagan photos=12 (own 12) — gate PASS, vision PASS
- PASS nafcon photos=10 (Commons/licensed stock 10) — gate PASS, vision PASS
- PASS tito-rads photos=8 (own 1 / Commons stock 7) — gate PASS, vision PASS

## Fixes made this session

- tito-rads: img/bbq.webp was 1200px long side (max size the restaurant's
  ordering site publishes); upscaled to 1600px with Lanczos + unsharp mask,
  WebP q82, and pushed. Gate re-run: PASS.

## Verification notes

- All photos across the 9 sites verified to open and be >=1600px long side
  (checked from repo with PIL; min long side per site 1600-2400).
- credits.txt present per site (15-magno and 23-pascua keep theirs at site
  root as credits.txt; the rest at img/credits.txt) with source URL + license.
- Pref pill: present on the 3 numbered contractor sites (07/15/23) only;
  confirmed absent on all 6 Filipino/nonprofit sites (gate checks this).
- Vision review: desktop Chromium + iPhone 13 WebKit full scroll down and up
  with screenshots for all 9 sites; review returned NO_BLOCKERS / PASS for all
  9 (demov2g-vision-results2.json in the jobs workspace). tito-rads re-shot
  after the photo fix.

## Screenshot paths (netclicks-jobs workspace)

- Before: shots-before/<site>/ (m-XX.png mobile, d-XX.png desktop)
- After:  demov2g-screens/<site>/ (m-XX.png mobile + m-menu.png, d-XX.png desktop)
- Vision verdicts: demov2g-vision-results2.json
- Final report: jobs-dec10/demov2g-report.md
