// Render post.html to a 1920x1080 PNG, plus a before/after strip.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = path.resolve(__dirname, '..');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: Number(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/post.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({ path: dir + '/' + (process.argv[3] || 'shots/after.png') });
  await b.close();
})();
