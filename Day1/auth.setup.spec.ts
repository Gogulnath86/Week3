import {test,expect} from "@playwright/test";

test('Leaf taps setup',async({page})=>{
await page.goto('http://leaftaps.com/opentaps/control/main');
//await expect(page.getByTitle("Leaftaps Login")).toBeVisible();
await page.locator("//input[@id='username']").fill("demoCSR2");
await page.locator("//input[@id='password']").fill("crmsfa");
await page.locator("//input[@class='decorativeSubmit']").click();
await page.getByRole('link',{name:'CRM/SFA'}).click();
//https://leaftaps.com/crmsfa/control/main?externalLoginKey=EL641094675473
await page.context().storageState({path:'utils/user.json'});

await page.waitForTimeout(30000);
});