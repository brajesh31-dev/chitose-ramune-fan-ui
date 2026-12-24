const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"whiteboard-tasks",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.getByRole('button',{name:'Toggle Arrange photos'}).click();assert.equal(await page.locator('#summary').textContent(),'1/1 COMPLETE');await page.getByRole('button',{name:'Remove Arrange photos'}).click();assert.equal(await page.locator('#summary').textContent(),'0/0 COMPLETE');}};
