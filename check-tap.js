const { chromium } = require('/usr/local/lib/node_modules/playwright');
const SITES = [
  '04-ubaldo-aguilera-construction-manteca','12-sumaya-painting-chula-vista','20-gonzaga-painting-design-bakersfield',
  '28-a-m-mallari-construction-burbank','dnew-aristocrat','fanhs-new-jersey','grill-21','minas-kitchenette','rb-filipino-cuisine'];
const BASE = 'https://ari-builds.github.io/free-filipino-business-sites/demo/';
(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  for (const site of SITES) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto(BASE + site + '/', { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1500); // let fonts/layout settle
    const tiny = await page.evaluate(() => Array.from(document.querySelectorAll('a,button,input[type="submit"],select,label'))
      .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44); })
      .map(el => `${el.tagName}:${el.textContent.trim().slice(0,24)}:[${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}]`));
    console.log(site, '->', tiny.length ? tiny.join(' ; ') : 'all tap targets >=44px');
    await context.close();
  }
  await browser.close();
})();
