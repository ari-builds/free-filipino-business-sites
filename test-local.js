const { chromium, webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

async function testPage(browserType, browserName, viewport) {
  const browser = await browserType.launch();
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', err => {
    errors.push(err.message);
  });

  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Take screenshot
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });
  await page.screenshot({ path: path.join(screenshotDir, `${browserName}-${viewport.width}x${viewport.height}-en.png`), fullPage: true });

  // Test language toggle
  const toggleBtn = page.locator('#langToggle');
  await toggleBtn.click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(screenshotDir, `${browserName}-${viewport.width}x${viewport.height}-tl.png`), fullPage: true });

  // Check for console errors after toggle
  await page.waitForTimeout(500);

  await browser.close();
  return { errors, browserName, viewport };
}

async function runTests() {
  const viewports = [
    { width: 390, height: 844 }, // WebKit mobile (iPhone 14 Pro)
    { width: 1440, height: 900 } // Chromium desktop
  ];

  const results = [];

  for (const vp of viewports) {
    console.log(`Testing WebKit at ${vp.width}x${vp.height}...`);
    const webkitResult = await testPage(webkit, 'webkit', vp);
    results.push(webkitResult);
    console.log(`WebKit ${vp.width}x${vp.height} errors:`, webkitResult.errors.length ? webkitResult.errors : 'None');

    console.log(`Testing Chromium at ${vp.width}x${vp.height}...`);
    const chromiumResult = await testPage(chromium, 'chromium', vp);
    results.push(chromiumResult);
    console.log(`Chromium ${vp.width}x${vp.height} errors:`, chromiumResult.errors.length ? chromiumResult.errors : 'None');
  }

  // Generate report
  const reportPath = path.join(__dirname, 'local-test-report.md');
  let report = '# Local Test Report\n\n';
  report += `Date: ${new Date().toISOString()}\n\n`;

  for (const r of results) {
    report += `## ${r.browserName} ${r.viewport.width}x${r.viewport.height}\n\n`;
    if (r.errors.length > 0) {
      report += `### Console Errors (${r.errors.length})\n\n`;
      for (const err of r.errors) {
        report += `- ${err}\n`;
      }
    } else {
      report += `**No console errors**\n\n`;
    }
    report += `Screenshots saved to screenshots/\n\n`;
  }

  fs.writeFileSync(reportPath, report);
  console.log(`Report saved to ${reportPath}`);

  const totalErrors = results.reduce((sum, r) => sum + r.errors.length, 0);
  if (totalErrors > 0) {
    console.log(`\n⚠️  Total errors: ${totalErrors}`);
    process.exit(1);
  } else {
    console.log('\n✅ All tests passed - no console errors');
  }
}

runTests().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
