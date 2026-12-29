import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-browser-tabwindow"
let pageTitle = "Practice Playground · Playwright Automation Practice"
let headerText = "New Tab vs New Window"

test.describe('handle tab and window', () => {
    test.beforeEach('Navigate to app', async ({ page }) => {
        //Navigate
        await page.goto(URL);
        await expect(page).toHaveTitle(pageTitle);
    })

    test('Handle tab', async ({ page }) => {
        const header = page.locator('#section-browser-tabwindow h2');
        await expect(header).toBeVisible();
        await expect(header).toHaveText(headerText);

        // Handle tab

        const [newTab] = await Promise.all

            ([

                page.context().waitForEvent('page'),
                page.locator('#btn-open-pw-tab').click()

            ])

        await expect(newTab).toHaveURL("https://playwright.dev/")

        await expect(newTab.locator('.container h1')).toBeVisible();

        // Now close the newaly opened tab

        await newTab.close();
    })
    test('HandleWindow', async ({ page }) => {

        const [newWindow] = await Promise.all([
            page.context().waitForEvent('page'),
            page.getByTestId('btn-open-mw-window').click()
        ])



        await expect(newWindow).toHaveURL('https://mobilewright.dev/');
        await newWindow.close();

    })




})