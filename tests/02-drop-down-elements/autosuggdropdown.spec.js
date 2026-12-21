import { test, expect } from "@playwright/test";


let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns"
let pageTitle="Practice Playground · Playwright Automation Practice";
let sectionHeader="Auto Suggestive Dropdown"


test('Auto suggest dropDown',async({page})=>
    {
        //Navigate to URL
        await page.goto(URL);
        //verify page title
        await expect(page).toHaveTitle(pageTitle);

        // verify Title of the section 
        await expect(page.locator('#section-autosuggest-dropdown h2')).toHaveText(sectionHeader);

        // enter seach charactor 
        await page.locator('#as-wrapper').click()
        await page.locator('#as-wrapper').pressSequentially('sm',{delay:100});

        // verify result box visible or not also we can check spinnner disabled or not
        await expect(page.locator('#as-spinner')).toBeAttached()
        await expect(page.locator('#as-spinner')).toBeHidden();
        await expect(page.locator('#as-results')).toBeVisible();

        // check all results are displayed with provided input start 

        let result=await page.locator('#as-results').allInnerTexts();
       
        let res= result[0].split('\n')

        let ex=res.every((name)=>name.startsWith("Sm"))
        expect(ex).toBe(true);

        await page.locator("div .as-results li").filter({hasText:'Smart Phone'}).click();
       // await expect(page.locator('#as-wrapper')).toContainText('Smart Phone')
        

        
})