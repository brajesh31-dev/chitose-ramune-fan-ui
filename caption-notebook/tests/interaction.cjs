const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"caption-notebook",run:async(page,downloadFile)=>{await page.locator('#save').click();assert.equal(await page.locator('#summary').textContent(),'1 CAPTIONED');assert.equal(JSON.parse(await downloadFile('Export captions','captions.json')).Gate,'Morning sunshine');}};
