import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-alerts"
let pageTitle = "Practice Playground · Playwright Automation Practice"

test.describe('handle confirmation pop up scenario', () => {
    test.beforeEach('Handle dismiss confirmation pop', async ({ page }) => {
        //Navigation
        await page.goto(URL);
        await expect(page).toHaveTitle(pageTitle);

        await expect(page.locator('#section-alerts h2')).toBeVisible();
    })
    test('handle dismiss scenario', async ({ page }) => {
        // Read the event listner
        page.on('dialog', async (dialog) => {
            // Print the confirmation pop message
            console.log('Confirmation pop', dialog.message());
            // add the assertion to is it conformtion pop up 
            expect(dialog.type()).toBe('confirm');
            // dismiss the pop up 
            await dialog.dismiss();
        })
        // click on the pop up
        await page.locator('#btn-confirm').click()

        await expect(page.locator('#confirm-result')).toHaveText('You pressed Cancel!')


    })
    test('Handle accept scenario on confirmation pop up', async ({ page }) => {
        page.on('dialog', async (dialog) => {

            console.log(dialog.message());
            expect(dialog.type()).toBe('confirm');

            await dialog.accept();

        })
        await page.locator('#btn-confirm').click();

        await expect(page.locator('#confirm-result')).toHaveText('You pressed OK!');

    })










})
