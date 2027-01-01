import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-datepicker-arrow"
let pageTitle = "Practice Playground · Playwright Automation Practice"

test('Handle jquery data picker for next year', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-datepicker-arrow h2')).toBeVisible();

    let jquryYear = "2030";
    let jquryMonth = "December";
    let jquryDate = "28";

    //now click on the text box where date picker is open 
    await page.locator('#dp-arrow-input').click();

    while (true) {
        let monthYear = await page.locator('#dp-arrow-month-label').textContent();
        if (monthYear.includes(jquryYear) && monthYear.includes(jquryMonth)) {
            break;
        }
        else {
            await page.locator('#dp-arrow-next').click();
        }

    }
})

test.only('Handle jquery data picker', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-datepicker-arrow h2')).toBeVisible();

    let jquryYear = "1991";
    let jquryMonth = "December";
    let jquryDate = "28";

    //now click on the text box where date picker is open 
    await page.locator('#dp-arrow-input').click();

    while (true) {
        let monthYear = await page.locator('#dp-arrow-month-label').textContent();
        let [month, year] = monthYear.split(" ");

        if (month.trim() === jquryMonth && year.trim() === jquryYear) {
            break;
        }
        else if (year.trim() < jquryYear || (year.trim() === jquryYear && month.trim() < jquryMonth)) {
            await page.locator('#dp-arrow-next').click();
        }
        else {
            await page.locator('#dp-arrow-prev').click();
        }
    }


})