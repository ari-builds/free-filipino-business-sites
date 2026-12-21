const { chromium, webkit, devices } = require('playwright');
const fs = require('fs');

const site = 'tita-lindas-bakery';
const base = 'https://ari-builds.github.io/free-filipino-business-sites/demo/tita-lindas-bakery/';
const out = `demov2f-screenshots/${site}`;
fs.mkdirSync(out, { recursive: true });

const IPHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1', isMobile: true, hasTouch: true };

async function scrollAndCapture(browserName, launchOpts, contextOpts, label){
  const browser = await (browserName === 'webkit' ? webkit : chromium).launch(launchOpts);
  const context = await browser.newContext({ ...contextOpts, viewport: contextOpts.viewport || { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle', timeout: 60000 });
  // wait for reveal images to load
  await page.waitForTimeout(1500);
  // top screenshot
  await page.screenshot({ path: `${out}/${label}-top.png`, fullPage: false });
  // scroll to bottom
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${label}-bottom.png`, fullPage: false });
  // scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${out}/${label}-top-again.png`, fullPage: false });
  await browser.close();
  console.log(`${label}: screenshots done`);
}

(async ()=>{
  let webkitOk = false;
  try {
    await scrollAndCapture('webkit', {}, IPHONE, 'm');
    webkitOk = true;
  } catch(e){
    console.log('WebKit unavailable (missing system libs):', e.message);
    try {
      await scrollAndCapture('chromium', { args: ['--no-sandbox'] }, IPHONE, 'm');
      console.log('Mobile (Chromium iPhone emulation) screenshots done');
    } catch(e2){
      console.error('Mobile failed:', e2.message);
    }
  }
  try {
    await scrollAndCapture('chromium', { args: ['--no-sandbox'] }, { viewport: { width: 1440, height: 900 } }, 'd');
  } catch(e){
    console.error('Chromium desktop failed:', e.message); process.exit(1);
  }
  console.log('SCREENSHOTS DONE (webkit=' + webkitOk + ')');
})().catch(e => { console.error(e); process.exit(1); });
