const { chromium } = require('/usr/local/lib/node_modules/playwright');
const fs = require('fs');

const SITES = [
  '04-ubaldo-aguilera-construction-manteca',
  '12-sumaya-painting-chula-vista',
  '20-gonzaga-painting-design-bakersfield',
  '28-a-m-mallari-construction-burbank',
  'dnew-aristocrat',
  'fanhs-new-jersey',
  'grill-21',
  'minas-kitchenette',
  'rb-filipino-cuisine',
];
const BASE = 'https://ari-builds.github.io/free-filipino-business-sites/demo/';

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const report = [];
  for (const site of SITES) {
    for (const [name, vp] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]]) {
      const context = await browser.newContext({ viewport: vp });
      const page = await context.newPage();
      const issues = [];
      try {
        await page.goto(BASE + site + '/', { waitUntil: 'networkidle', timeout: 45000 });
        // horizontal overflow
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        if (overflow) issues.push('horizontal overflow');
        // images not loaded / broken
        const broken = await page.evaluate(() => Array.from(document.querySelectorAll('img'))
          .filter(img => !img.complete || img.naturalWidth === 0 ||
            (img.naturalWidth > 0 && img.naturalHeight > 0 && Math.max(img.naturalWidth, img.naturalHeight) < 1600))
          .map(img => img.src));
        if (broken.length) issues.push('images not fully loaded: ' + broken.join(','));
        // tap targets on mobile
        if (name === 'mobile') {
          const tiny = await page.evaluate(() => Array.from(document.querySelectorAll('a,button'))
            .filter(el => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; })
            .map(el => el.textContent.trim().slice(0, 30)));
          if (tiny.length) issues.push('tiny tap targets: ' + tiny.join(','));
        }
      } catch (e) {
        issues.push('error: ' + e.message);
      }
      report.push({ site, viewport: name, issues: issues.length ? issues : ['none'] });
      await context.close();
    }
  }
  await browser.close();
  fs.writeFileSync('screenshots/blocker-review.json', JSON.stringify(report, null, 2));
  for (const r of report) console.log(r.site, r.viewport, '->', r.issues.join('; '));
})();
