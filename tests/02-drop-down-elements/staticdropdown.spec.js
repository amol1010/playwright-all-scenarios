import {test,expect} from "playwright/test"

let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns"
let pageTitle="Practice Playground · Playwright Automation Practice";

test('Handle static dropdown',async({page})=>
    {
        //navigate
        await page.goto(URL)
        // verify page title 
        await expect(page).toHaveTitle(pageTitle)
        
        // verify page section is visiable 

        await expect(page.locator('#section-dropdowns h2')).toBeVisible();
        await expect(page.locator('#section-dropdowns h2')).toHaveText('Static Dropdowns')

        // click on the drodown
        
        let staticDropDown=page.getByTestId('dropdown-country');
        await staticDropDown.click();
        // get all dropdown values 
        let country=await staticDropDown.allTextContents();
        console.log(country)
        await staticDropDown.selectOption('India');
        

    })

