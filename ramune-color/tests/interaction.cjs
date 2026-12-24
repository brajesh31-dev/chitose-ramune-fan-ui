const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"ramune-color",run:async(page,downloadFile)=>{await page.locator('#color').fill('#ffdb60');assert.equal(await page.locator('#bottle path').getAttribute('fill'),'#ffdb60');await page.locator('#label').fill('Picnic');assert.equal(await page.locator('#bottle text').textContent(),'Picnic');}};
