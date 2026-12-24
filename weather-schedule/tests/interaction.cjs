const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"weather-schedule",run:async(page,downloadFile)=>{await page.locator('#sky').selectOption('Rainy');assert.equal(await page.locator('#summary').textContent(),'RAINY PLAN');assert.match(await page.locator('#plans').textContent(),/Library story/);}};
