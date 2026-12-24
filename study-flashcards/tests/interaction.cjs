const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"study-flashcards",run:async(page,downloadFile)=>{await page.locator('#flip').click();assert.equal(await page.locator('#card').textContent(),'Blue-green');await page.locator('#next').click();assert.equal(await page.locator('#card').textContent(),'Citrus');}};
