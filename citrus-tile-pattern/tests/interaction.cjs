const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"citrus-tile-pattern",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1 color 1'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'2 COLORED');assert.equal(await page.getByRole('button',{name:'Tile 4 color 2'}).count(),1);}};
