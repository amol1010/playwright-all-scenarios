import {test,expect} from "@playwright/test";
import path from 'path'

let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-text-inputs"
let pageTitle="Practice Playground · Playwright Automation Practice";
let fileURL="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-upload-standard"

test('Handle single file upload',async({page})=>
    {
        // Launch the app
        await page.goto(URL);
        // verify the title
        await expect(page).toHaveTitle(pageTitle);
        // navigate to download section 
        await page.locator('[data-testid="pp-nav-module-file-handling"]').click();
        // verify particular URL
        await expect(page).toHaveURL(fileURL);

        // verify choose file is enable
        await expect(page.locator('[data-testid="upload-single"]')).toBeVisible();
        
        // file upload 
       // await page.locator('[data-testid="upload-single"]').click()
        let filePath=path.resolve(__dirname,'..','..','test-data','amol.pdf')
        await page.locator('[data-testid="upload-single"]').setInputFiles(filePath);

        await expect(page.getByTestId('upload-single-result')).toHaveText('amol.pdf');
    })

test.only('Handle multiple file upload',async({page})=>
    {
        // Launch the app
        await page.goto(URL);
        // verify the title
        await expect(page).toHaveTitle(pageTitle);
        // navigate to download section 
        await page.locator('[data-testid="pp-nav-module-file-handling"]').click();
        // verify particular URL
        await expect(page).toHaveURL(fileURL);
        // verify multiple file upload visible
        await expect(page.locator('#upload-multiple')).toBeVisible();
        //Upload file 

        let amolfilePath=path.resolve(__dirname,'..','..','test-data','amol.pdf');
        let varadhfilePath=path.resolve(__dirname,'..','..','test-data','varadh.pdf');

        //use setinputfile to upload 
        await page.locator('#upload-multiple').setInputFiles([amolfilePath,varadhfilePath]);
        let uploadedCount= await page.locator('#upload-multiple-count').textContent();
        expect(Number(uploadedCount)).toBe(2)
    })