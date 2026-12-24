const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-icon-match",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Card 1',exact:true}).click();await page.getByRole('button',{name:'Card 5',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/3 MATCHES · 1 MOVES');}};
