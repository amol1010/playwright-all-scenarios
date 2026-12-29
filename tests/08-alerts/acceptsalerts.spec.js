import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-alerts"
let pageTitle = "Practice Playground · Playwright Automation Practice"


test('Handle accept alert pop', async ({ page }) => {
    //Navigation
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-alerts h2')).toBeVisible();

    //handle simple alert
    // on is event listener 
    page.on('dialog', async (dialog) => {
        // if we want to print the messgae
        console.log(dialog.message());
        // assertion 
        expect(dialog.type()).toBe('alert');
        // accept the dialog box
        await dialog.accept();
    })
    await page.locator('#btn-alert').click();

    await expect(page.locator('#alert-result-section #alert-result')).toHaveText('Alert accepted.');





})