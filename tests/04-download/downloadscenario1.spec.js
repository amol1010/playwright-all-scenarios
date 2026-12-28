import { test, expect } from "@playwright/test"
import path from 'path'
import fs from "fs/promises";



let URL = "https://www.playwrightautomation.com/practice.html#section-upload-downloads";
let pageTitle = "Practice Playground · Playwright Automation Practice";

test('Download File and rename it and add text to it', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    // download file 
    const [downloadedFile] = await Promise.all(
        [
            page.waitForEvent('download'),
            page.locator('#btn-download-csv').click()
        ])

    let fileName = downloadedFile.suggestedFilename();
    expect(fileName).toBe('genxevo-course-template-day.csv');

    let filePath = path.resolve(__dirname, '..', '..', 'test-data', 'amoldownload.csv');

    await downloadedFile.saveAs(filePath);

    // verify file exists 
    //expect(fs.existsSync(filePath)).toBeTruthy();

    // now read the file 

    let original = fs.readFile(filePath, 'utf8', (err, data) => {

    })
    //Write file replace all exsting content with new content we need use append file to add new content to exsting file
    fs.writeFile(filePath, 'amolPawar', (err) => {
        if (err) {
            console.error(err);
        }
        console.log('File written successfully');
    })

    /*// Append text on a new line
    await fs.appendFile(filePath, "\namolPawar", "utf8");

    // Verify both the old and new content are there
    const updated = await fs.readFile(filePath, "utf8");
    expect(updated).toBe(original + "\namolPawar");*/





})