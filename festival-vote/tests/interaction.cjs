const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"festival-vote",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Vote Photo wall'}).click();await page.getByRole('button',{name:'Vote Craft table'}).click();assert.equal(await page.locator('#summary').textContent(),'2 VOTES');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1 VOTES');}};
