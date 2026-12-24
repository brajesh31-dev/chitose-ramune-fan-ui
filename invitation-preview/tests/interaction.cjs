const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"invitation-preview",run:async(page,downloadFile)=>{await page.locator('#title').fill('Picnic day');assert.equal(await page.locator('#title-out').textContent(),'Picnic day');await page.locator('#place').fill('');assert.equal(await page.locator('#summary').textContent(),'INCOMPLETE');}};
