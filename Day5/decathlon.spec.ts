import {test,expect} from "@playwright/test";

test('decathlon checkout', async({page})=> {

await page.goto('https://www.decathlon.in/');
await expect(page).toHaveTitle("Buy Sporting Goods, Sportswear and Equipments | Download App");
await page.locator("//input[@type='search']").click();
await page.locator("//input[@type='search']").fill("shoes");
await page.locator("//span[text()= 'Shoes']").first().click();
await page.locator("//span[@data-test-id='title:Gender']").click();
await page.locator("//input[@data-test-id='filter-checkbox-gender_id_en-MEN']").click();
await page.getByRole('button',{name:'Category'}).click();
await page.locator("//input[@data-test-id='filter-checkbox-nature_id_en-Sport Shoes']").click();
await page.getByRole('button',{name:'Size'}).click();
await page.locator("//input[@data-test-id='filter-checkbox-indian_size-11']").click();
await page.locator("//span[text()='Most relevant']").click();
await page.getByRole('option',{name:'Highest discount'}).click();
await page.locator("//img[@alt = 'Canvas Skateboarding / Longboarding Low-Top Shoes Vulca 100 - Black']").click();
await page.getByAltText("Unisex Skating Canvas Shoes Low Top Vulca 100 - Light Blue").click();
await page.waitForTimeout(3000);
await page.getByRole('button',{name:'Select size 4'}).click();
await page.waitForTimeout(3000);
await page.getByRole('button',{name:'Add to cart'}).click();
const val = await page.locator("//span[@data-test-id ='header-desktop:cart-count-badge']").innerText();
console.log("The total items in the cart is:",val);
expect(val).toBe('1');
});
