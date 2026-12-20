import {test,expect} from "@playwright/test"

let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns"
let pageTitle="Practice Playground · Playwright Automation Practice";
let expectedDropDownValues=['Automation Tester','QA Engineer',
  'QA Lead',
  'Software Engineer',
  'Software Architect',
  'DevOps Engineer',
  'Business Analyst',
  'Database Administrator',
  'Network Administrator',
  'Product Manager'
]
let role='QA Lead'

test('Handle custom dropdown',async({page})=>
    {
        //Navigate to URL 
        await page.goto(URL);
        // verify the page title
        await expect(page).toHaveTitle(pageTitle);

        // verify heading title of section is displayed 
        await expect(page.getByRole('heading',{name:'Bootstrap Dropdown'})).toBeVisible();

        // verify placehoder text
       let dropdown= page.getByTestId("bootstrap-dropdown")
        await expect(dropdown).toContainText( "Select");
        await dropdown.click();

        // Click on the dropdown icon 

        let actualDropDownValues=await dropdown.locator('ul li').allInnerTexts();
        await expect(actualDropDownValues).toEqual(expectedDropDownValues);
        
        // click on the Role

        await dropdown.locator('ul li').filter({hasText:`${role}`}).click();
        // verify element is attached to dom or not 
    
       await expect(page.locator("#bd-selected-value")).toBeAttached();

        // verify dropdown selected value us displayed or not 

        await expect(page.locator("#bd-selected-value")).toHaveText(role);
        

        
        
    })