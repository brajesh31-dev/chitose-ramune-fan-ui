const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"quote-card",run:async(page,downloadFile)=>{await page.locator('#text').fill('Hello');await page.locator('#align').selectOption('center');assert.equal(await page.locator('#summary').textContent(),'5 CHARACTERS');assert.equal(await page.locator('#quote').evaluate(x=>x.style.textAlign),'center');}};
