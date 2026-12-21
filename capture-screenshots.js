const { webkit, chromium } = require('/usr/local/lib/node_modules/playwright');
const fs = require('fs');
const path = require('path');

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
const OUT = path.join(process.cwd(), 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

function pct(n) { return Math.round(n); }

async function scrollAndCapture(page, tag, dir) {
  // Screenshot at top
  await page.screenshot({ path: path.join(dir, `${tag}-top.png`), fullPage: false });
  const size = page.viewportSize();
  // Scroll down in steps, capture at quarter marks
  const steps = 4;
  for (let i = 1; i <= steps; i++) {
    await page.evaluate(
      ({ i, steps, vh }) => window.scrollTo(0, (document.body.scrollHeight - vh) * (i / steps)),
      { i, steps, vh: size.height }
    );
    await page.waitForTimeout(700); // let reveal/IntersectionObserver animations play
    await page.screenshot({ path: path.join(dir, `${tag}-q${i}.png`), fullPage: false });
  }
  // Scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(dir, `${tag}-top-again.png`), fullPage: false });
}

(async () => {
  const results = [];
  // iPhone 13 on WebKit
  const iphone = { name: 'iphone-13', width: 390, height: 844 };
  // Desktop Chromium
  const desktop = { name: 'desktop-chromium', width: 1440, height: 900 };

  for (const site of SITES) {
    for (const [browserName, browserType, viewport] of [
      ['webkit-iphone13', webkit, iphone],
      ['chromium-desktop', chromium, desktop],
    ]) {
      const browser = await browserType.launch({
        headless: true,
        args: browserName === 'chromium-desktop' ? ['--no-sandbox', '--disable-setuid-sandbox'] : [],
      });
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        ...(browserName === 'webkit-iphone13'
          ? { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1' }
          : {}),
      });
      const page = await context.newPage();
      const url = BASE + site + '/';
      const dir = path.join(OUT, site, browserName);
      fs.mkdirSync(dir, { recursive: true });
      try {
        console.log(`Capturing ${site} [${browserName}] ${url}`);
        await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
        await scrollAndCapture(page, browserName, dir);
        results.push({ site, browser: browserName, url, screenshots: fs.readdirSync(dir) });
        console.log(`  OK ${browserName}`);
      } catch (e) {
        console.log(`  FAIL ${browserName}: ${e.message}`);
        results.push({ site, browser: browserName, url, error: e.message });
      }
      await browser.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'capture-manifest.json'), JSON.stringify(results, null, 2));
  console.log('DONE. Manifest written to screenshots/capture-manifest.json');
})();
