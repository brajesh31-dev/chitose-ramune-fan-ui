const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-print-sort",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Favorite Picnic'}).click();await page.locator('#only').check();assert.equal(await page.locator('#summary').textContent(),'1 PRINTS');assert.match(await page.locator('#prints .card').textContent(),/Picnic/);}};
