import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-datepicker-arrow"
let pageTitle = "Practice Playground · Playwright Automation Practice"

test.only('Handle dropdown based date picker', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle)

    await expect(page.locator('#section-datepicker-dropdown h2')).toBeVisible();
    let jquryYear = "2030";
    let jquryMonth = "December";
    let jquryDate = "28";
    await page.locator('#dp-dd-month').selectOption(jquryMonth);
    await page.locator('#dp-dd-year').selectOption(jquryYear)

    let days = page.locator('#section-datepicker-dropdown tbody td');
    await expect(days.first()).toBeVisible();

    let count = await days.count();

    for (let i = 0; i < count; i++) {
        let day = await days.nth(i).textContent();
        if (day.trim() === jquryDate) {
            await days.nth(i).click();
            break
        }
    }

    await expect(page.locator('#dp-dd-display')).toContainText(`${jquryDate} Dec ${jquryYear}`)




})