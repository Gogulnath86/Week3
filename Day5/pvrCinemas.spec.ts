import {test,expect} from "@playwright/test";

test("pvr cinemas Booking", async({page})=>{

    await page.goto("https://www.pvrcinemas.com/");
    await expect(page).toHaveTitle("PVR Cinemas")

    await page.locator(".cinemas-inactive").click();
    await page.getByRole('button', { name: 'select cinema'}).click();
    
    const listbox = page.getByRole('listbox');
    const cinemaOption = listbox.getByRole('option', { name: /INOX The Marina Mall, OMR, Chennai/i })
    .or(listbox.getByText(/INOX The Marina Mall, OMR, Chennai/i));
    await cinemaOption.first().click();
    await page.locator("body > div.p-dropdown-panel.p-component.p-ripple-disabled.p-connected-overlay-enter-done > div > ul > li:nth-child(2)").click();
    await page.locator("body > div.p-dropdown-panel.p-component.p-ripple-disabled.p-connected-overlay-enter-done > div > ul > li:nth-child(2)").click();
    await page.locator("body > div.p-dropdown-panel.p-component.p-ripple-disabled.p-connected-overlay-enter-done > div > ul > li:nth-child(3)").click();
    await page.getByRole('button',{name:'Submit'}).click();
    await page.getByRole('button',{name:'Accept'}).click();
    await page.locator('#root > section > div > div > div.col-md-9.seat-views > div.seat-layout > div > div:nth-child(3) > div > div > tr:nth-child(8) > td:nth-child(20)').click();
    await page.locator('#root > section > div > div > div.col-md-9.seat-views > div.seat-layout > div > div:nth-child(3) > div > div > tr:nth-child(8) > td:nth-child(21)').click();
    await page.getByRole('button',{name:'Proceed'}).click();
    await expect(page.locator("//*[@id='root']/div[3]/div[2]/div/div[7]/div/div/div/h6[2]/span")).toHaveValue('436.04');

    
})
