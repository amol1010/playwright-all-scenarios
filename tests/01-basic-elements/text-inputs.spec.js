    import { test, expect } from "@playwright/test";

    //Test Data
    let URL="https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-text-inputs"
    let pageTitle="Practice Playground · Playwright Automation Practice"
    let name="Amol";
    let email="Tester123@gmail.com";
    let userAddress="Tower 4 Cybcer city magarpatta"

    test('Verify text input section',async({page})=>
        {
            await test.step('navigate to application',async()=>
                {
                    await page.goto(URL)
                });
                // Example of  page assertions 
            await test.step('verify page title',async()=>
                {
                    await expect(page).toHaveTitle(pageTitle);
                });
            await test.step('Enter Name',async()=>
                {
                    await page.getByPlaceholder('Enter your name').fill(name)
                });
            await test.step('Enter your email',async()=>
                {
                    await page.getByPlaceholder('Enter your email').fill(email);
                });
            await test.step('Enter address',async()=>
                {
                    await page.locator('[data-testid="input-address"]').fill(userAddress)
                })
            await test.step('Click on submit',async()=>
                {
                    await page.getByRole('button',{ name:'Submit'}).click();
                })
                // Text Assertions 
            await test.step('verify submitted ',async()=>
                {
                    await expect(page.locator('[data-testid="text-inputs-status"]')).toContainText('submitted');
                })

        })
