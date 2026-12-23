import { test, expect } from "@playwright/test"
import path from 'path'
import fs from 'fs'
let URL = "https://www.playwrightautomation.com/practice.html#section-upload-downloads"
let pageTitle = "Practice Playground · Playwright Automation Practice";



test('Verify download file scemnario', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    // Download the file
    const [downloaded] = await Promise.all(
        [
            page.waitForEvent('download'),
            page.locator('a#btn-download-svg').click()

        ])

    // verify downloaded file name
    let fileName = downloaded.suggestedFilename();
    expect(fileName).toBe('genxevo-logo.svg');
    // save the file to specific location and change the file name
    let filePath = path.resolve(__dirname, '..', '..', 'test-data', fileName);
    await downloaded.saveAs(filePath)

    // Verify the file exists

    expect(fs.existsSync(filePath)).toBeTruthy();



})