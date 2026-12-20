#!/usr/bin/env python3
"""Demo site quality gate. Usage: demo_gate.py <base_url_of_site/> [--filipino]
Fails on: placeholder/SVG photos, small or missing photos, placeholder text, emoji,
pref.js on Filipino/nonprofit sites (or missing on others), missing hamburger menu,
missing scroll-reveal motion, broken internal links."""
import sys,re,io,urllib.request,urllib.parse
from html.parser import HTMLParser
try:
    from PIL import Image
except ImportError: Image=None
UA={'User-Agent':'Mozilla/5.0 demo-gate'}
def get(u,binary=False):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=25) as r:
            b=r.read(); return r.status,(b if binary else b.decode('utf-8','ignore'))
    except Exception as e: return 0,(b'' if binary else '')
EMOJI=re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF\U0001F000-\U0001F2FF]')
PLACEHOLDER=re.compile(r'lorem ipsum|placeholder|TODO|coming soon photo|your (business|org) name|example\.com|\[insert',re.I)
class P(HTMLParser):
    def __init__(s): super().__init__(); s.imgs=[]; s.links=[]; s.scripts=[]; s.bg=[]
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=='img': s.imgs.append(a)
        if t=='a' and a.get('href'): s.links.append(a['href'])
        if t=='script' and a.get('src'): s.scripts.append(a['src'])
        st=a.get('style') or ''
        for m in re.findall(r'url\([\'"]?([^\'")]+)',st): s.bg.append(m)
def check(base,filipino):
    fails=[]; seen=set(); pages=[base]; photos=0
    code,html=get(base)
    if code!=200: return [f'home {code}'],0
    p=P(); p.feed(html)
    for h in p.links:
        u=urllib.parse.urljoin(base,h)
        if u.startswith(base) and u.endswith('.html') and u not in pages: pages.append(u)
    for pg in pages[:8]:
        code,html=get(pg)
        if code!=200: fails.append(f'{pg} -> {code}'); continue
        p=P(); p.feed(html)
        txt=re.sub(r'(?s)<(script|style).*?</\1>','',html); txt=re.sub(r'<[^>]+>',' ',txt)
        if EMOJI.search(txt): fails.append(f'emoji on {pg.rsplit("/",1)[-1] or "index"}')
        m=PLACEHOLDER.search(txt)
        if m: fails.append(f'placeholder text "{m.group(0)}" on {pg.rsplit("/",1)[-1] or "index"}')
        has_pref=any('pref.js' in s for s in p.scripts)
        if filipino and has_pref: fails.append(f'pref pill on Filipino/nonprofit page {pg.rsplit("/",1)[-1] or "index"}')
        if not filipino and not has_pref: fails.append(f'missing pref pill on {pg.rsplit("/",1)[-1] or "index"}')
        if pg==base:
            if not re.search(r'mobile-menu|hamburger|menu-toggle|nav-toggle',html,re.I): fails.append('no hamburger menu')
            if not re.search(r'IntersectionObserver|\brv\b|reveal',html+''.join(p.scripts),re.I):
                js=''.join(get(urllib.parse.urljoin(pg,s))[1] for s in p.scripts if not s.startswith('http'))
                if 'IntersectionObserver' not in js: fails.append('no scroll-reveal motion')
        for a in p.imgs+[{'src':b} for b in p.bg]:
            src=a.get('src') or ''
            if not src or src.startswith('data:'): continue
            u=urllib.parse.urljoin(pg,src)
            if u in seen: continue
            seen.add(u)
            low=src.lower()
            if re.search(r'logo|icon|favicon|badge|qr',low): continue
            if low.endswith('.svg'): fails.append(f'SVG/drawn image used as photo: {src}'); continue
            code,b=get(u,True)
            if code!=200 or len(b)<8000: fails.append(f'broken/tiny image ({len(b)}B): {src}'); continue
            photos+=1
            if Image:
                try:
                    w,h=Image.open(io.BytesIO(b)).size
                    if w<1000 and h<1000: fails.append(f'low-res {w}x{h}: {src}')
                except Exception: fails.append(f'unreadable image: {src}')
    if photos<4: fails.append(f'only {photos} real photos on site')
    return fails,photos
if __name__=='__main__':
    base=sys.argv[1].rstrip('/')+'/'; fil='--filipino' in sys.argv
    f,n=check(base,fil)
    print(('PASS' if not f else 'FAIL'),base,f'photos={n}',f'issues={len(f)}')
    for x in f[:40]: print('  -',x)
    sys.exit(1 if f else 0)
