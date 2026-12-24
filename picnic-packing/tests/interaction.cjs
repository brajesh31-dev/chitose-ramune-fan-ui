const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"picnic-packing",run:async(page,downloadFile)=>{await page.getByLabel('Blanket').check();assert.equal(await page.locator('#summary').textContent(),'1/4 PACKED');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 PACKED');}};
