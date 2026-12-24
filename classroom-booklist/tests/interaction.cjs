const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"classroom-booklist",run:async(page,downloadFile)=>{await page.getByLabel('Summer Sky').check();assert.equal(await page.locator('#summary').textContent(),'1/4 READ');await page.locator('#hide').check();assert.equal(await page.locator('#list input').count(),3);}};
