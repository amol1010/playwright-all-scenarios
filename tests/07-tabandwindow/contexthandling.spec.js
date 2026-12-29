
import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-browser-tabwindow"
let pageTitle = "Practice Playground · Playwright Automation Practice"


test('Handle context handling', async ({ page }) => {
    //Navigation
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);



    await expect(page.locator('#section-browser-context-handling h2')).toBeVisible();

    // handle new tab
    const [randomPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.locator('#browser-random-doc-btn').click()
    ])
    await randomPage.waitForLoadState();
    console.log('opened:', randomPage.url())


})
// Handle Multiple window tabs
test('Handle Multiple window tab', async ({ page, context }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-browser-context-handling h2')).toBeVisible();


    //Handle Multiple tab or 3 tab and verify each tab
    let tabs = []
    context.on('page', tab => tabs.push(tab));

    await page.locator('#browser-multi-tabs-btn').click();

    await Promise.all(tabs.map(tab => tab.waitForLoadState()))



})






