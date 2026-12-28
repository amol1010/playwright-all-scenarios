import { test, expect } from "@playwright/test"
import path from 'path'
import fs from 'fs/promises'

let URL = "https://www.playwrightautomation.com/practice.html#section-upload-workflow";
let pageTitle = "Practice Playground · Playwright Automation Practice";
let tabTitle = "Excel / CSV Upload & Download Lab · Playwright Automation Practice"
let tabURL = "https://www.playwrightautomation.com/excel-upload-download-lab.html"

test.only('Download CSV file update it and reupload and verify the content', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    //verify title 
    await expect(page.locator('#section-upload-workflow h3')).toBeVisible();
    await expect(page.locator('#section-upload-workflow h3')).toHaveText('End-to-End Workflow');

    // Click on the Open excel playground link and handle tab 

    const [fileHandlingLab] = await Promise.all(
        [
            context.waitForEvent('page'),
            page.locator('#btn-open-excel-playground').click(),

        ])
    await expect(fileHandlingLab).toHaveTitle(tabTitle);
    await expect(fileHandlingLab).toHaveURL(tabURL);

    // await expect(fileHandlingLab.locator('section h2')).toBeVisible();

    // Handle Download file scenario 
    const [downloadFile] = await Promise.all(
        [
            fileHandlingLab.waitForEvent('download'),
            fileHandlingLab.locator('#btn-download-dataset').click(),
        ])
    // get the filename of the downloaded file check if it is correct
    const downloadedFileName = await downloadFile.suggestedFilename();
    await expect(downloadedFileName).toBe('watches-shoes-catalog.csv');

    // save the downloaded file to specific location 

    let filePath = path.resolve(__dirname, '..', '..', 'test-data', downloadedFileName);
    await downloadFile.saveAs(filePath)
    //await expect(fs.existsSync(filePath)).toBeTruthy();

    // Now i need to read the file 

    const content = await fs.readFile(filePath, 'utf8');
    console.log(content);

    const rows = content.trim().split(/\r?\n/).map(line => line.split(','));
    console.log(rows);

    const priceCol = rows[0].indexOf('Price');
    const idCol = rows[0].indexOf('ID');
    const row = rows.find(r => r[priceCol].replace('$', '').trim() === '5500');
    row[priceCol] = row[priceCol].replace('5500', '6500')
    const id = row[idCol];

    await fs.writeFile(filePath, rows.map(r => r.join(',')).join('\n'), 'utf8');



    // Upload the file 

    await fileHandlingLab.locator('input[type="file"]').setInputFiles(filePath)
    await fileHandlingLab.pause();

    // verify table updated 

    expect(fileHandlingLab.getByTestId('dataset-status')).toContainText(/uploaded/);













})