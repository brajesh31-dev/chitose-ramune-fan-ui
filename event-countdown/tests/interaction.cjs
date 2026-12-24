const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"event-countdown",run:async(page,downloadFile)=>{assert.equal(await page.locator('#count').textContent(),'6 days');await page.locator('#event').fill('2026-12-24');assert.equal(await page.locator('#summary').textContent(),'EVENT TODAY');}};
