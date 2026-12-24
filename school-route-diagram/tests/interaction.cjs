const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"school-route-diagram",run:async(page,downloadFile)=>{await page.locator('#route').selectOption('Picnic');assert.equal(await page.locator('#summary').textContent(),'Gate → Picnic → Stage');assert.equal(await page.locator('#map line[stroke="#147c8b"]').count(),2);}};
