const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"club-practice-time",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),"95 minutes");await page.locator('#count').fill('3');assert.equal(await page.locator('#result').textContent(),"70 minutes");}};
