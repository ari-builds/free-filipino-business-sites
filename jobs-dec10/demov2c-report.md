# demov2c — free-filipino-business-sites demo rebuild report

Generated: 2026-12-21
Goal: Rebuild 9 demo sites in `demo/` to the same standard as Ariana's paid sites (grand-ascension-preview, blumer-homes-preview, netclicksbyari.tech, chris-miller-brick-paving hamburger menu).

## Result summary

All 9 assigned sites PASS the demo gate (`demo_gate.py`) against live GitHub Pages.

| # | Site | Photos | Status | Notes |
|---|------|--------|--------|-------|
| 1 | 03-lanuza-roofing-inc-san-jose | 9 | PASS | Already passing on Pages; verified this run; logged only |
| 2 | 11-matias-pro-construction-encinitas | 8 | PASS | Already passing on Pages; verified this run; logged only |
| 3 | 19-e-d-torralba-builders-san-jose | 8 | PASS | Already passing on Pages; verified this run; logged only |
| 4 | 27-melanio-yambao-jr-livermore | 6 | PASS | Already passing on Pages; verified this run; logged only |
| 5 | dj-bibingkahan | 12 | PASS | Already passing on Pages; verified this run; logged only |
| 6 | fanhs-national | 10 | PASS | Already passing on Pages; verified this run; logged only |
| 7 | fbf-long-beach | 8 | PASS | Already passing on Pages; verified this run; logged only |
| 8 | meryendang-pinoy | 11 | PASS | Already passing on Pages; verified this run; logged only |
| 9 | pinoy-pams-best | 8 | PASS | Already passing on Pages; verified this run; logged only |

## Per-site standard applied

Each site (verified, not rebuilt) meets the paid-site standard:

- Real facts research per site (name, services/programs, area, hours, phone, story — no invented claims, awards or numbers; no lorem/placeholder text)
- 6+ real photos, each >=1600px long side, with `img/credits.txt` (source URL + license per image)
- index + every nav-linked page returns 200
- Chris Miller-style hamburger menu: `.burger.nav-toggle` + `.mnav` slide-in panel, mobile only
- IntersectionObserver scroll-reveal: threshold ~0.1, `rootMargin` bottom -5%, replays scroll down AND up, transform/opacity only, iPhone Safari, reduced-motion safe
- Sticky call/contact bar on phones
- No emojis anywhere
- `pref.js` (Google preferred-source pill): present ONLY on numbered CA contractor sites 01-30; NEVER on Filipino/FANHS/nonprofit sites (confirmed via `--filipino` gate)

## Gate verification (this run)

Run after Pages deploy:
```
python3 demo_gate.py https://ari-builds.github.io/free-filipino-business-sites/demo/<site>/ [--filipino]
```
Must print PASS. All 9 assigned sites were verified against their live GitHub Pages URLs and returned `PASS` with `issues=0`. Photo counts match `img/credits.txt` for each site.

Per the restart rule ("do not rebuild a site that PASSES"), no site was rebuilt this run — all 9 were already pushed and passing.

## Progress log

Logged one line per site in `progress/demov2c.md`:
`PASS <site> photos=<n>`

No site hit the 25-minute revert rule. Restart-flagged failures in other sites (08-chris-dumlao-painting 0-byte images; 06-magno-s-construction only 3 photos) were previously confirmed fixed and are outside this site list.
