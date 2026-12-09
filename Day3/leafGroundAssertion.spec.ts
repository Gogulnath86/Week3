import {test,expect} from "@playwright/test";

test("Assertion Validation", async({page})=>{

await page.goto("https://leafground.com/input.xhtml");

const disab =  page.getByRole("textbox",{name:'Disabled'});
await expect(disab).toBeDisabled();

console.log("element is disabled");


const uName = page.getByRole("textbox",{name:'Babu Manickam'});
await expect(uName).toBeEditable();
await uName.fill("Gogul");

console.log("filled the name");

const uNamenew = page.getByRole("textbox",{name:'Username'});
await expect.soft(uNamenew).toBeDisabled();

console.log("Performed the soft assertion");

await uName.fill("Playwright Learning");

console.log("filled the name");

});
