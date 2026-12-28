import { test, expect } from "@playwright/test"
import path from 'path'
import fs from 'fs'

let URL = "https://www.playwrightautomation.com/practice.html#section-upload-downloads";
let pageTitle = "Practice Playground · Playwright Automation Practice";

test('Download pdf file and search name in it', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    // download PDF file 

    const [download] = await Promise.all(
        [
            page.waitForEvent('download'),
            page.locator('#btn-download-pdf').click()
        ])
    // get the filename of the downloaded file check if it is correct 
    let pdfFileName = await download.suggestedFilename();
    await expect(pdfFileName).toBe('genxevo-profile-course-guide.pdf');
    // save the donloaded file to specific location
    const filePath = path.resolve(__dirname, '..', '..', 'test-data', pdfFileName);
    await download.saveAs(filePath);

    await expect(fs.existsSync(filePath)).toBeTruthy();




})
