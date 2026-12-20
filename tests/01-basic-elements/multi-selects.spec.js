import {test, expect} from "@playwright/test"

const URL = "https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-multiselects";
const pageTitle = "Practice Playground · Playwright Automation Practice";

test('MultiSelect Scenario',async({page})=>
    {
        // Navigate 
        await page.goto(URL);
        // Verify Title
        await expect(page).toHaveTitle(pageTitle);
        //Verify section title using soft assertion
        await expect.soft(page.locator("#section-multiselects h2")).toHaveText('Multi Selects')
        // Select few brands 
        let dropDown=page.getByTestId('multiselect-colors')
        // verify total count of brands 
        const option= dropDown.locator('option')
        await expect(option).toHaveCount(9)
        // Select multi option from DropDown 
        await dropDown.selectOption(['nike','puma','adidas']);
        //verify checked values assertiosn forselected brands
       // await expect(dropDown).toHaveValues(['nike', 'puma', 'adidas'])

    })
   