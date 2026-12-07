import {test,expect} from "@playwright/test";

test('Leaf taps login',async({page})=>{
await page.goto('https://leaftaps.com/crmsfa/control/main?externalLoginKey=EL641094675473');

});