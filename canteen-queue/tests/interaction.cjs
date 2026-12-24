const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"canteen-queue",run:async(page,downloadFile)=>{await page.locator('#next').click();await page.locator('#serve').click();assert.equal(await page.locator('#summary').textContent(),'2 WAITING');await page.locator('#undo').click();assert.match(await page.locator('#queue .card').first().textContent(),/101/);}};
