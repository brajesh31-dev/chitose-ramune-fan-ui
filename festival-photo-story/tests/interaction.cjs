const assert = require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports = {
  name: 'festival-photo-story',
  run: async (page, downloadFile) => {
    await page.getByRole('button', { name: 'Select Picnic blanket' }).press('Enter');
    assert.equal(
      await page.evaluate(() => document.activeElement.getAttribute('aria-label')),
      'Select Picnic blanket'
    );
    await page.locator('#move').click();
    assert.match(await page.locator('.print').first().textContent(), /A picnic together/);
    await page.locator('#caption').fill('Summer picnic');
    await page.locator('#save').click();
    assert.match(await page.locator('.print').first().textContent(), /Summer picnic/);
    await page.locator('#layout').selectOption('strip');
    assert.equal(await page.locator('#collage').getAttribute('data-layout'), 'strip');
    assert.equal(
      JSON.parse(await downloadFile('Export collage', 'festival-photo-story.json')).prints[0]
        .caption,
      'Summer picnic'
    );
    await page.locator('#undo').click();
    assert.equal(await page.locator('#collage').getAttribute('data-layout'), 'grid');
  }
};
