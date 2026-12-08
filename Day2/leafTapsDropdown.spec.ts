import {test,expect, Locator} from "@playwright/test";

test('Leaf taps leads',async({page})=>{
await page.goto('http://leaftaps.com/opentaps/control/main');

await page.locator("input[name='USERNAME']").fill("demoCSR2");
await page.locator("input[name='PASSWORD']").fill("crmsfa");
await page.locator("input[class='decorativeSubmit']").click();
await page.locator('text=CRM/SFA').click();

await page.locator('text=Leads').first().click();
await page.locator('text=Create Lead').first().click();

const details:Locator =  page.locator('#createLeadForm_industryEnumId option');

await page.waitForLoadState('domcontentloaded');
console.log(await details.count());

const ddcount:number = await details.count();

for(let index=0;index<ddcount;index++){

let ddElements= await details.nth(index).innerText();
console.log(ddElements);
}

});
