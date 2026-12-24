const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs'),
  http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(process.env.GALLERY_ROOT || path.resolve(__dirname, '..')),
  server = http.createServer((req, res) => {
    try {
      const u = new URL(req.url, 'http://localhost'),
        f = path.resolve(root, '.' + u.pathname);
      if (f !== root && !f.startsWith(root + path.sep)) return res.writeHead(404).end();
      const target = fs.statSync(f).isDirectory() ? path.join(f, 'index.html') : f;
      res.setHeader(
        'Content-Type',
        {
          '.html': 'text/html',
          '.css': 'text/css',
          '.js': 'text/javascript',
          '.webp': 'image/webp',
          '.svg': 'image/svg+xml'
        }[path.extname(target)] || 'application/octet-stream'
      );
      res.end(fs.readFileSync(target));
    } catch {
      res.writeHead(404).end();
    }
  });
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
      : {})
  });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      });
      await page.goto('http://127.0.0.1:' + server.address().port + '/');
      assert.equal(await page.locator('.card').count(), 25);
      assert.match(await page.locator('h1').textContent(), /A summer\s+worth keeping\./);
      assert.equal(
        await page.locator('img').evaluateAll(async (imgs) => {
          imgs.forEach((i) => (i.loading = 'eager'));
          await Promise.all(imgs.map((i) => i.decode()));
          return imgs.every((i) => i.naturalWidth > 0);
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      await page.getByRole('button', { name: 'Festival', exact: true }).click();
      assert.equal(await page.locator('.card:visible').count(), 7);
      await page.getByLabel('Search panels').fill('photo print sort');
      assert.equal(await page.locator('.card:visible').count(), 1);
      await page.getByRole('button', { name: 'Try Photo Print Sort' }).click();
      assert.equal(await page.locator('#preview-title').textContent(), 'Photo Print Sort');
      assert.equal(await page.locator('#standalone').getAttribute('href'), 'photo-print-sort/');
      await page.frameLocator('#demo').getByRole('button', { name: 'Favorite Picnic' }).click();
      await page.frameLocator('#demo').locator('#only').check();
      assert.equal(await page.frameLocator('#demo').locator('#summary').textContent(), '1 PRINTS');
      await page.getByLabel('Search panels').fill('nonexistent');
      assert.equal(await page.locator('.card:visible').count(), 0);
      await page.getByLabel('Search panels').fill('');
      await page.getByRole('button', { name: 'All', exact: true }).click();
      assert.equal(await page.locator('.card:visible').count(), 25);
      await page.getByRole('button', { name: 'Try Festival Photo Story' }).click();
      await page
        .frameLocator('#demo')
        .getByRole('button', { name: 'Select Picnic blanket' })
        .click();
      await page.frameLocator('#demo').locator('#move').click();
      assert.match(
        await page.frameLocator('#demo').locator('.print').first().textContent(),
        /A picnic together/
      );
      await page.waitForFunction(() => {
        const i = document.querySelector('#demo');
        const m = i.contentDocument?.querySelector('main');
        return (
          m &&
          Math.abs(i.clientHeight - Math.max(450, Math.ceil(m.getBoundingClientRect().height))) <= 4
        );
      });
      assert.deepEqual(errors, []);
      await page.screenshot({
        path: '/tmp/chitose-ramune-gallery-' + width + '.png',
        fullPage: true
      });
      await page.close();
      console.log('Chitose Ramune gallery PASS', width);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
