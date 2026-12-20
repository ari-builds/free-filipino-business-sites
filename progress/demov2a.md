# demov2a progress — free-filipino-business-sites demo rebuild

Status: all 10 assigned sites already pushed to origin/main and PASS the demo gate (demo_gate.py) against live GitHub Pages. No rebuilds required per rule "do not rebuild a site that PASSES." pref.js present only on numbered contractor sites (01, 09, 17, 25); absent on Filipino/FANHS sites.

PASS 01-matias-flooring-san-marcos photos=9
PASS 09-matias-brothers-construction-inc-seaside photos=8
PASS 17-magno-development-group-beverly-hills photos=8
PASS 25-ubaldo-luna-garrido-san-bernardino photos=7
PASS chickn-rotonda photos=8
PASS fanhs-hampton-roads photos=8
PASS fanhs-santa-clara photos=10
PASS little-quiapo photos=10
PASS pilipino-grill photos=7
PASS tyang-gelays photos=10

## Final QA pass (Dec 20)
All 10 re-verified on live Pages: gate PASS, Playwright desktop Chromium + iPhone 13 WebKit 0 issues, vision NO_BLOCKERS (OpenRouter gpt-6.2-sol fallback; NVIDIA vision endpoint 503/404).
Fixes: mobile ticker wraps instead of clipping (01/09/17/25/fanhs-santa-clara/little-quiapo/tyang-gelays); 01 phone band uses no-people trim photo; 25 hero sharp no-people roller photo; fanhs-santa-clara phone hero stacked (full group photo, text below) + community photo top-anchored; 09 preview link contrast; tyang-gelays lumpia band sharpened. pref.js only on 01/09/17/25.
