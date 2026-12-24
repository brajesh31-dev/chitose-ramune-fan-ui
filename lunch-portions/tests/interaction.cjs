const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"lunch-portions",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),"20 portions");await page.locator('#people').fill('10');assert.equal(await page.locator('#result').textContent(),"24 portions");}};
