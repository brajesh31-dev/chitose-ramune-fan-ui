const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"poster-size",run:async(page,downloadFile)=>{await page.locator('#width').fill('30');assert.equal(await page.locator('#summary').textContent(),'900 SQUARE UNITS');}};
