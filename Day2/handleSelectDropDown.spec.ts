import {expect,test} from '@playwright/test';

test('Handling Drop Down', async({page})=>{

await page.goto("https://www.telerik.com/contact");

//await page.locator("#Dropdown-1").selectOption({value:'General Inquiries'});

const DD1 = page.locator("#Dropdown-1");
await DD1.selectOption({value:'General Inquiries'});

//await page.locator("#Dropdown-2").selectOption({label:'DevCraft'});

const DD2 = page.locator("#Dropdown-2");
await DD2.selectOption({label:'DevCraft'});

//await page.locator("#Country-1").selectOption({index: 2});

const DD3 = page.locator("#Country-1");
await DD3.selectOption({index: 2});

expect(DD1).toHaveValue('General Inquiries');
expect(DD2).toHaveValue('DevCraft');
expect(DD3).toHaveValue('Afghanistan');

await page.waitForTimeout(30000);

});