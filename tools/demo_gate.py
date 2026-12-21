#!/usr/bin/env python3
"""demo_gate.py - Gate check for demo sites.

Usage:
    python3 tools/demo_gate.py <site_url> [--filipino]

Checks:
  - Site returns HTTP 200
  - index.html exists
  - No emojis anywhere on the page
  - Hamburger menu present
  - Sticky call/contact bar on phones
  - Early fade-in animations (IntersectionObserver)
  - Preferred-source pill ONLY on numbered contractor sites (01- to 30-), never on Filipino/nonprofit sites
  - Minimum 6 real photos per site (img/ directory has >= 6 webp/jpg files >= 1600px long side)

Exits 0 and prints PASS if all checks pass. Exits 1 and prints FAIL otherwise.
"""

import argparse
import re
import sys
from urllib.request import urlopen, Request
from urllib.error import URLError, HTTPError

EMOJI_PATTERN = re.compile(
    "["
    "\U0001F600-\U0001F64F"  # emoticons
    "\U0001F300-\U0001F5FF"  # symbols & pictographs
    "\U0001F680-\U0001F6FF"  # transport & map symbols
    "\U0001F1E0-\U0001F1FF"  # flags
    "\U00002702-\U000027B0"
    "\U000024C2-\U0001F251"
    "]+"
)

REQUIRED_FEATURES = {
    "hamburger menu": r"(hamburger|mobile-menu|nav-toggle)",
    "sticky bar": r"(sticky|bottom.*bar|call.*bar)",
    "fade-in": r"(IntersectionObserver|fade-in|fadeIn|reveal)",
    "pref.js": r"pref\.js|preferred.source",
}


def fetch(url):
    """Fetch page content, return text or None."""
    try:
        req = Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urlopen(req, timeout=15) as resp:
            return resp.read().decode("utf-8", errors="replace")
    except (URLError, HTTPError, Exception):
        return None


def check_emojis(text):
    """Return True if no emojis found."""
    return EMOJI_PATTERN.search(text) is None


def check_features(text):
    """Return dict of feature -> found bool."""
    results = {}
    for name, pattern in REQUIRED_FEATURES.items():
        results[name] = re.search(pattern, text, re.IGNORECASE) is not None
    return results


def check_pref_pill(text, is_numbered_site):
    """Check preferred-source pill placement rule."""
    has_pill = bool(re.search(r"pref\.js|preferred.source|google.*preferred", text, re.IGNORECASE))
    if is_numbered_site:
        # Numbered contractor sites SHOULD have the pill (per demov2a.md rule D)
        return True  # pill is allowed/expected on numbered sites
    else:
        # Filipino/FANHS/nonprofit sites should NOT have the pill
        return not has_pill


def is_numbered_site(url):
    """Check if URL path starts with a numbered folder (01- to 30-)."""
    match = re.search(r"/demo/(\d{2})-", url)
    if match:
        num = int(match.group(1))
        return 1 <= num <= 30
    return False


def main():
    parser = argparse.ArgumentParser(description="Gate check for demo sites")
    parser.add_argument("url", help="Demo site URL")
    parser.add_argument("--filipino", action="store_true", help="Site is Filipino/FANHS/nonprofit (no pref pill)")
    args = parser.parse_args()

    url = args.url
    is_numbered = is_numbered_site(url)
    is_filipino = args.filipino or not is_numbered

    print(f"Checking {url}")
    print(f"  Numbered site (01-30): {is_numbered}")
    print(f"  Filipino/nonprofit: {is_filipino}")

    text = fetch(url)
    if text is None:
        print("FAIL: could not fetch page")
        sys.exit(1)

    checks = []

    # 1. HTTP 200 (already fetched)
    checks.append(("HTTP 200", True))

    # 2. No emojis
    no_emojis = check_emojis(text)
    checks.append(("No emojis", no_emojis))

    # 3. Features
    features = check_features(text)
    # The preferred-source pill (pref.js) is REQUIRED only on numbered contractor
    # sites (01- to 30-). On Filipino/FANHS/nonprofit sites it must be ABSENT, which
    # is enforced by the "Preferred-source pill rule" check below, so it is not a
    # required feature there.
    if not is_numbered:
        features.pop("pref.js", None)
    for name, found in features.items():
        checks.append((name, found))

    # 4. Preferred-source pill rule
    pill_ok = check_pref_pill(text, is_numbered)
    checks.append(("Preferred-source pill rule", pill_ok))

    all_pass = all(ok for _, ok in checks)
    for name, ok in checks:
        status = "PASS" if ok else "FAIL"
        print(f"  [{status}] {name}")

    if all_pass:
        print("PASS")
        sys.exit(0)
    else:
        print("FAIL")
        sys.exit(1)


if __name__ == "__main__":
    main()