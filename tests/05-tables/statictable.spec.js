import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-table-static";
let pageTitle = "Practice Playground · Playwright Automation Practice";

test('Handle static table scenario', async ({ page }) => {


    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-table-static h2')).toBeVisible();
    await expect(page.locator('#section-table-static h2')).toHaveText('Static Web Table');

    // Handle table 



    let row = page.locator('#section-table-static tbody tr');
    const rowCount = await row.count();
    for (let i = 0; i < rowCount; i++) {
        let cells = row.nth(i).locator('td');

        let country = await cells.nth(0).innerText()
        let gold = Number(await cells.nth(2).innerText());
        let silver = Number(await cells.nth(3).innerText());
        let bronze = Number(await cells.nth(4).innerText());
        let total = Number(await cells.nth(5).innerText());

        expect(gold + silver + bronze, `Total is wrong for ${country}`).toBe(total);


    }




})