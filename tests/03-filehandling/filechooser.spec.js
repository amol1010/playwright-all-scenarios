import { test, expect } from "@playwright/test"

import path from 'path'

let URL = "https://www.playwrightautomation.com/practice.html"
let pageTitle = "Practice Playground · Playwright Automation Practice";
let fileURL = "https://www.playwrightautomation.com/practice.html#section-upload-challenges"


test('Handle filechooser Event', async ({ page }) => {
    //Navigate to URL 
    await page.goto(URL);
    //verify the page title 
    await expect(page).toHaveTitle(pageTitle);
    await page.locator('[data-testid="pp-nav-module-file-handling"]').click();
    // navigate to upload challnges 
    await page.locator('[href="#section-upload-challenges"]').click();
    // verify particular URL
    await expect(page).toHaveURL(fileURL);

    let filePath = path.resolve(__dirname, '..', '..', 'test-data', 'amol.pdf')

    const [upload] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator('#upload-multiple').click()
    ])
    await upload.setFiles(filePath);

})