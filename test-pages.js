const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const demos = [
  'claritas',
  'dnew-aristocrat',
  'barrio-fiesta',
  'noypi-grocery',
  'pilipino-grill',
  'fbf-long-beach'
];

const pages = {
  'claritas': ['index.html', 'menu.html', 'about.html', 'catering.html', 'visit.html'],
  'dnew-aristocrat': ['index.html', 'menu.html', 'about.html', 'catering.html', 'visit.html'],
  'barrio-fiesta': ['index.html', 'menu.html', 'about.html', 'catering.html', 'visit.html'],
  'noypi-grocery': ['index.html', 'shop.html', 'order.html', 'about.html', 'visit.html'],
  'pilipino-grill': ['index.html', 'menu.html', 'about.html', 'catering.html', 'visit.html'],
  'fbf-long-beach': ['index.html', 'services.html', 'about.html', 'visit.html', 'give.html']
};

const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'desktop', width: 1440, height: 900 }
];

async function testPage(page, url, demo, pageName, viewport) {
  const errors = [];
  try {
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

    // Check for horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.body.scrollWidth > window.innerWidth;
    });
    if (overflow) {
      errors.push(`Horizontal overflow detected`);
    }

    // Check for broken images
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);
    });
    if (brokenImages.length > 0) {
      errors.push(`Broken images: ${brokenImages.join(', ')}`);
    }

    // Check for tiny tap targets (buttons/links smaller than 44x44px on mobile)
    if (viewport.name === 'mobile') {
      const tinyTargets = await page.evaluate(() => {
        const elements = Array.from(document.querySelectorAll('a, button, input[type="submit"], select'));
        return elements.filter(el => {
          const rect = el.getBoundingClientRect();
          return rect.width < 44 || rect.height < 44;
        }).map(el => ({
          tag: el.tagName,
          text: el.textContent?.trim().slice(0, 50),
          width: Math.round(el.getBoundingClientRect().width),
          height: Math.round(el.getBoundingClientRect().height)
        }));
      });
      if (tinyTargets.length > 0) {
        errors.push(`Tiny tap targets: ${JSON.stringify(tinyTargets.slice(0, 5))}`);
      }
    }

    // Check for white-on-white text (text color same as background)
    const whiteOnWhite = await page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll('p, h1, h2, h3, h4, span, a, li, td, th'));
      const issues = [];
      elements.forEach(el => {
        const style = window.getComputedStyle(el);
        const color = style.color;
        const bgColor = style.backgroundColor;
        // Simple check for white text on white background
        if (color === 'rgb(255, 255, 255)' && (bgColor === 'rgb(255, 255, 255)' || bgColor === 'rgba(0, 0, 0, 0)')) {
          // Check if there's a parent with a different background
          let parent = el.parentElement;
          let hasDarkBg = false;
          while (parent && parent !== document.body) {
            const pStyle = window.getComputedStyle(parent);
            if (pStyle.backgroundColor !== 'rgba(0, 0, 0, 0)' && pStyle.backgroundColor !== 'rgb(255, 255, 255)') {
              hasDarkBg = true;
              break;
            }
            parent = parent.parentElement;
          }
          if (!hasDarkBg) {
            issues.push({
              tag: el.tagName,
              text: el.textContent?.trim().slice(0, 50),
              color,
              bgColor
            });
          }
        }
      });
      return issues;
    });
    if (whiteOnWhite.length > 0) {
      errors.push(`Potential white-on-white text: ${JSON.stringify(whiteOnWhite.slice(0, 3))}`);
    }

    // Check for required elements
    const hasH1 = await page.$('h1') !== null;
    if (!hasH1) {
      errors.push('Missing H1');
    }

    const hasNoindex = await page.$('meta[name="robots"][content="noindex"]') !== null;
    if (!hasNoindex) {
      errors.push('Missing noindex meta');
    }

    const hasTelLink = await page.$('a[href^="tel:"]') !== null;
    if (!hasTelLink) {
      errors.push('Missing tap-to-call (tel:) link');
    }

    const hasSchema = await page.$('script[type="application/ld+json"]') !== null;
    if (!hasSchema) {
      errors.push('Missing schema.org structured data');
    }

    const hasGivingBackLink = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a'));
      return links.some(a => a.href.includes('giving-back'));
    });
    if (!hasGivingBackLink) {
      errors.push('Missing "Giving Back" footer link');
    }

    // Check for Google Maps embed on visit page
    if (pageName === 'visit.html') {
      const hasMap = await page.$('iframe[src*="maps.google"]') !== null || await page.$('iframe[src*="google.com/maps"]') !== null;
      if (!hasMap) {
        errors.push('Missing Google Maps embed on visit page');
      }
    }

  } catch (e) {
    errors.push(`Error: ${e.message}`);
  }
  return errors;
}

async function runTests() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  const allResults = {};
  let totalErrors = 0;

  for (const demo of demos) {
    allResults[demo] = {};
    for (const pageName of pages[demo]) {
      allResults[demo][pageName] = {};
      for (const viewport of viewports) {
        await page.setViewport({ width: viewport.width, height: viewport.height });
        const url = `file:///tmp/ffbs/demo/${demo}/${pageName}`;
        console.log(`Testing ${demo}/${pageName} at ${viewport.name} (${viewport.width}x${viewport.height})...`);
        const errors = await testPage(page, url, demo, pageName, viewport);
        allResults[demo][pageName][viewport.name] = errors;
        if (errors.length > 0) {
          totalErrors += errors.length;
          console.log(`  ❌ ${errors.join('; ')}`);
        } else {
          console.log(`  ✅ OK`);
        }
      }
    }
  }

  await browser.close();

  // Save results
  fs.writeFileSync('/tmp/ffbs/test-results.json', JSON.stringify(allResults, null, 2));

  console.log('\n=== SUMMARY ===');
  console.log(`Total errors: ${totalErrors}`);

  for (const demo of demos) {
    for (const pageName of pages[demo]) {
      for (const viewport of viewports) {
        const errors = allResults[demo][pageName][viewport.name];
        if (errors.length > 0) {
          console.log(`\n${demo}/${pageName} (${viewport.name}):`);
          errors.forEach(e => console.log(`  - ${e}`));
        }
      }
    }
  }

  return allResults;
}

runTests().catch(console.error);