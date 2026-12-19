#!/usr/bin/env python3
"""
Generate demo/index.html for free-filipino-business-sites
Lists all 74 demo folders as cards grouped by category.
"""

import os
import re
from pathlib import Path

DEMO_DIR = Path(__file__).parent / "demo"
OUTPUT_FILE = DEMO_DIR / "index.html"

# Category definitions
CONTRACTORS = [f"{i:02d}-" for i in range(1, 31)]

FANHS_CHAPTERS = [
    "fanhs-central-coast",
    "fanhs-chicago",
    "fanhs-hampton-roads",
    "fanhs-metro-ny",
    "fanhs-national",
    "fanhs-new-jersey",
    "fanhs-ocie",
    "fanhs-oregon",
    "fanhs-sacramento-delta",
    "fanhs-san-francisco",
    "fanhs-santa-clara",
    "fanhs-seattle",
]

NONPROFIT_ORGS = [
    "nafcon",
    "nafaum",
    "faagb",
    "faal",
    "fbf-long-beach",
]

NONPROFITS = FANHS_CHAPTERS + NONPROFIT_ORGS

def extract_title_and_city(index_html_path):
    """Extract business name and city from demo index.html"""
    try:
        content = index_html_path.read_text()
        # Get title
        title_match = re.search(r'<title>([^<]+)</title>', content)
        if not title_match:
            return None, None
        title = title_match.group(1)
        # Decode HTML entities
        title = title.replace('&#x27;', "'").replace('&amp;', '&')

        # Parse title format: "Business Name | Description in City" or "Business Name | Category in City, State"
        # or "Business Name | City, State"
        parts = title.split('|')
        if len(parts) >= 2:
            name = parts[0].strip()
            location_part = parts[1].strip()
            # Extract city from location part
            # Format: "Category in City, State" or "City, State" or "Authentic Filipino Food in Los Angeles"
            city_match = re.search(r'in\s+([^,]+(?:,\s*[A-Z]{2})?)', location_part)
            if city_match:
                city = city_match.group(1).strip()
            else:
                # Try to get the last part after comma
                city_parts = location_part.split(',')
                if len(city_parts) >= 2:
                    city = city_parts[-2].strip() + ', ' + city_parts[-1].strip()
                else:
                    city = location_part
        else:
            name = title
            city = ""

        return name, city
    except Exception as e:
        print(f"Error reading {index_html_path}: {e}")
        return None, None

def get_category(folder_name):
    """Determine category for a demo folder"""
    # Check contractors (01-30)
    for prefix in CONTRACTORS:
        if folder_name.startswith(prefix):
            return "contractors"
    # Check nonprofits
    if folder_name in NONPROFITS:
        return "nonprofits"
    # Default to businesses
    return "businesses"

def main():
    # Get all demo folders
    demo_folders = sorted([d.name for d in DEMO_DIR.iterdir() if d.is_dir()])

    # Categorize
    categories = {
        "businesses": {"title": "Filipino Businesses", "items": []},
        "nonprofits": {"title": "Filipino Nonprofits", "items": []},
        "contractors": {"title": "California Contractors (01–30)", "items": []},
    }

    for folder in demo_folders:
        index_path = DEMO_DIR / folder / "index.html"
        if not index_path.exists():
            print(f"Warning: No index.html in {folder}")
            continue

        name, city = extract_title_and_city(index_path)
        if not name:
            name = folder.replace('-', ' ').title()
            city = ""

        cat = get_category(folder)
        categories[cat]["items"].append({
            "folder": folder,
            "name": name,
            "city": city,
            "url": f"{folder}/"
        })

    # Generate HTML
    html = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>All Demo Sites | Free Filipino Business Sites</title>
<meta name="description" content="Browse all 74 demo sites: Filipino businesses, nonprofits, and California contractors.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%227%22 fill=%22%23f2b705%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --ink:#1c1917;--muted:#57534e;--line:#e7e2d9;--bg:#fbf8f3;
  --sun:#f2b705;--red:#c8102e;--blue:#0038a8;
  --nce-accent:#0038a8;--nce-soft:#eef3ff;--nce-line:#e7e2d9;
  --nce-side:#10213f;--nce-side-ink:#f4f6fb
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,system-ui,sans-serif;color:var(--ink);background:var(--bg);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:Fraunces,Georgia,serif;line-height:1.1;margin:0}
a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
header{position:sticky;top:0;z-index:5;background:rgba(251,248,243,.9);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:12px}
.logo{font-weight:600;text-decoration:none;display:flex;align-items:center;gap:8px;min-height:44px}
.logo svg{width:22px;height:22px}
.cta{display:inline-flex;align-items:center;min-height:46px;padding:0 22px;border-radius:999px;background:var(--blue);color:#fff;text-decoration:none;font-weight:600}
.cta.ghost{background:transparent;color:var(--ink);border:1.5px solid var(--line)}
.hero{padding:72px 0 56px}
.hero h1{font-size:clamp(38px,5.6vw,64px);margin-bottom:8px}
.hero p.lead{font-size:19px;color:var(--muted);max-width:560px;margin:0}
section{padding:72px 0}
section h2{font-size:clamp(28px,3.6vw,40px);margin-bottom:4px}
.sub{color:var(--muted);max-width:640px;margin:0 0 36px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px;transition:box-shadow .2s,border-color .2s}
.card:hover{box-shadow:0 12px 30px -15px rgba(16,33,63,.35);border-color:var(--blue)}
.card h3{font-size:18px;margin:0 0 6px;color:var(--ink)}
.card .meta{font-size:14px;color:var(--muted);margin:0 0 10px}
.card .link{font-size:13px;color:var(--blue);font-weight:600}
.cat-divider{display:flex;align-items:center;gap:16px;margin:48px 0 24px}
.cat-divider::before,.cat-divider::after{content:"";flex:1;height:1px;background:var(--line)}
.cat-divider span{font-family:Fraunces,serif;font-size:22px;color:var(--ink);white-space:nowrap}
footer{padding:36px 0 60px;color:var(--muted);font-size:15px;border-top:1px solid var(--line)}
footer a{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:860px){
  .hero{padding:44px 0 36px}
  section{padding:52px 0}
}
@media(prefers-reduced-motion:no-preference){
  .rise{opacity:0;transform:translateY(16px);transition:opacity .6s,transform .6s}
  .rise.in{opacity:1;transform:none}
}
</style>
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="../"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#f2b705"/><g stroke="#f2b705" stroke-width="2" stroke-linecap="round"><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></g></svg>NetClicks by Ari</a>
  <a class="cta ghost" href="../">← Back to home</a>
</div></header>

<main>
<section class="hero">
  <div class="wrap">
    <div class="rise">
      <h1>All Demo Sites</h1>
      <p class="lead">74 live previews — real businesses, nonprofits, and contractors. Click any card to explore.</p>
    </div>
  </div>
</section>

'''

    # Add each category
    for cat_key in ["businesses", "nonprofits", "contractors"]:
        cat = categories[cat_key]
        if not cat["items"]:
            continue

        html += f'''  <section>
    <div class="wrap">
      <div class="cat-divider rise"><span>{cat["title"]}</span></div>
      <p class="sub rise">{len(cat["items"])} sites</p>
      <div class="grid">
'''
        for item in cat["items"]:
            city_html = f'<p class="meta">{item["city"]}</p>' if item["city"] else ''
            html += f'''        <a class="card rise" href="{item["url"]}">
          <h3>{item["name"]}</h3>
          {city_html}
          <p class="link">demo/{item["folder"]}/</p>
        </a>
'''
        html += '''      </div>
    </div>
  </section>
'''

    html += '''</main>

<footer><div class="wrap">NetClicks by Ari · <a href="mailto:netclicksbyari@gmail.com">netclicksbyari@gmail.com</a> · <a href="https://netclicksbyari.tech">netclicksbyari.tech</a></div></footer>

<script>
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rise').forEach(el=>io.observe(el));
</script>
</body>
</html>
'''

    OUTPUT_FILE.write_text(html)
    print(f"Generated {OUTPUT_FILE}")
    print(f"Businesses: {len(categories['businesses']['items'])}")
    print(f"Nonprofits: {len(categories['nonprofits']['items'])}")
    print(f"Contractors: {len(categories['contractors']['items'])}")
    print(f"Total: {sum(len(c['items']) for c in categories.values())}")

if __name__ == "__main__":
    main()