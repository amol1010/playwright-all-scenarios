import {test,expect} from "@playwright/test"

let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns"
let pageTitle="Practice Playground · Playwright Automation Practice";
let sectionHeader="Dynamic Dependent Dropdown"


test('Handle Dynamic DropDown Sceanrio',async({page})=>
    {
        await page.goto(URL);
        await expect(page).toHaveTitle(pageTitle)

        await expect(page.locator("#section-dependent-dropdown h2")).toHaveText(sectionHeader);

        //Click on the country dropdown 
        await page.locator('#dep-country').click();

        await page.locator('#dep-country').selectOption('India');

        

         await page.locator('#dep-state').click();
         await page.locator('#dep-state').selectOption('Maharashtra');

         await page.locator('#dep-city').click();
         await page.locator('#dep-city').selectOption('Pune')

         
        await expect(page.locator("#dep-selected-display")).toContainText(/India → Maharashtra → Pune/)
        

        
        
    })