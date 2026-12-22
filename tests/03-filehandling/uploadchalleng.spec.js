import {test,expect} from "@playwright/test";
import path from 'path'

let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-text-inputs"
let pageTitle="Practice Playground · Playwright Automation Practice";
let fileURL="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-upload-challenges"

test('Handle upload challange',async({page})=>
    {
        // Launch the app
        await page.goto(URL);
        // verify the title
        await expect(page).toHaveTitle(pageTitle);
        // navigate to download section 
        await page.locator('[data-testid="pp-nav-module-file-handling"]').click();
       // navigate to upload challnges 
       await page.locator('[href="#section-upload-challenges"]').click();
        // verify particular URL
        
        await expect(page).toHaveURL(fileURL);
        let filePath=path.resolve(__dirname,'..','..','test-data','amol.pdf')
        
        await page.getByTestId('upload-hidden').setInputFiles(filePath);
        // Verify uploaded filename
        await expect(page.getByTestId('upload-hidden-result')).toHaveText('amol.pdf');
    


    })