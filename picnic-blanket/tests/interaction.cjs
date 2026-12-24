const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"picnic-blanket",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Spot 2',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1 PLACES');await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0 PLACES');}};
