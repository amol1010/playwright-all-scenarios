import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-browser-tabwindow"
let pageTitle = "Practice Playground · Playwright Automation Practice"
let headerText = "New Tab vs New Window"

test('Scenario1: Open Document tab', async ({ page }) => {
    //Navigate
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    // Header message is visible
    const header = page.locator('#section-browser-tabwindow h2');
    await expect(header).toBeVisible();
    await expect(header).toHaveText(headerText);

    // Handle tab

    const [newTab] = await Promise.all

        ([

            page.context().waitForEvent('page'),
            page.locator('#btn-open-pw-tab').click()

        ])
    await newTab.waitForURL("https://playwright.dev/");

    await expect(newTab.locator('.container h1')).toBeVisible();

    // Now close the newaly opened tab

    await newTab.close();



})