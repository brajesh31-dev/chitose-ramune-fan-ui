const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"class-timetable",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1 OVERLAPS');await page.getByRole('button',{name:'Remove Welcome'}).click();assert.equal(await page.locator('#summary').textContent(),'0 OVERLAPS');}};
