import {test,expect} from "@playwright/test";

test('Leaf taps leads',async({page})=>{
await page.goto('http://leaftaps.com/opentaps/control/main');
//await expect(page.getByTitle("Leaftaps Login")).toBeVisible();
await page.locator("//input[@id='username']").fill("Demosalesmanager");
await page.locator("//input[@id='password']").fill("crmsfa");
await page.locator("//input[@class='decorativeSubmit']").click();

await page.getByRole('link',{name:'CRM/SFA'}).click();
//click leads
await page.getByRole('link',{name:'Leads'}).click();
await page.getByRole('link',{name:'Create Lead'}).click();
await page.locator("//input[@id='createLeadForm_companyName']").fill("testleaf");
await page.locator("//input[@id='createLeadForm_firstName']").fill("test");
await page.locator("//input[@id='createLeadForm_lastName']").fill("leaf");
await page.locator("//input[@name='personalTitle']").fill("Mr");
await page.locator("//input[@name='generalProfTitle']").fill("Er");
await page.locator("//input[@name='annualRevenue']").fill("1000000");
await page.locator("//input[@name='departmentName']").fill("T004");
await page.locator("//input[@id='createLeadForm_primaryPhoneNumber']").fill("8220366870");
await page.locator("//input[@class='smallSubmit']").click();

});
