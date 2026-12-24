const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"presentation-layout",run:async(page,downloadFile)=>{await page.locator('#layout').selectOption('title');assert.equal(await page.locator('#content').isVisible(),false);await page.locator('#layout').selectOption('stacked');assert.equal(await page.locator('#slide').getAttribute('data-layout'),'stacked');}};
