import {test,expect} from "@playwright/test"

let URL ="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-checkboxes"
let pageTitle="Practice Playground · Playwright Automation Practice"
let expectedDays=['Select All','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'
]

test('Checkbox Text Scenario',async({page})=>
    {
        await test.step('navigate to application',async()=>
            {
                await page.goto(URL);
            });
        await test.step('verify the page title',async()=>
            {
                await expect(page).toHaveTitle(pageTitle);
            })
        await test.step('verify checkbox title visible',async()=>
            {
                await expect(page.locator("#section-checkboxes h2")).toBeVisible();
                await expect(page.locator("#section-checkboxes h2")).toHaveText("Checkboxes")
            })
        await test.step('verify all checboxes names',async()=>
            {
               const actualDays= await page.locator(" #section-checkboxes fieldset label").allInnerTexts()
                expect(actualDays).toEqual(expectedDays)
            })
        await test.step("Select all days and verify",async()=>
            {
                await page.locator("fieldset #day-select-all").check();
                let checkBox= page.locator('#section-checkboxes input[type="checkbox"]');
                let checkBoxCount=await checkBox.count()

                for(let i=0;i<checkBoxCount;i++)
                {
                    await expect(checkBox.nth(i)).toBeChecked();
                }

            })
    })