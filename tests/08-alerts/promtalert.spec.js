
import { test, expect } from "@playwright/test"
let URL = "https://www.playwrightautomation.com/practice.html#section-alerts"
let pageTitle = "Practice Playground · Playwright Automation Practice"

test.only('handle prompt alert', async ({ page }) => {
    //Navigation
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);
    await expect(page.locator('#section-alerts h2')).toBeVisible();

    //Handle Prompt alet messgae 

    page.on('dialog', async (dialog) => {

        await dialog.accept('Amol');


    })
    await page.locator('#btn-prompt').click();
    await expect(page.locator('#prompt-result')).toContainText('Amol')

})