import { test, expect } from "@playwright/test"


let URL = "https://www.playwrightautomation.com/practice.html#section-table-dynamic";
let pageTitle = "Practice Playground · Playwright Automation Practice";

test.only('Print all column headers', async ({ page }) => {

    //Navigation
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    // verify dynamic header
    let header = page.locator('#section-table-dynamic h2')
    await expect(header).toBeVisible();
    await expect(header).toHaveText('Dynamic Table');

    // get the all headers name 
    const headernames = await page.locator("#section-table-dynamic thead th").allInnerTexts();
    // allInnertext will return array 
    console.log(headernames)

    // click on the regenrate 
    await page.getByRole('button', { name: 'Regenerate' }).click();
    const regenratedHeaderNames = await page.locator("#section-table-dynamic thead th").allInnerTexts();

    expect(headernames.sort()).toEqual(regenratedHeaderNames.sort())


})