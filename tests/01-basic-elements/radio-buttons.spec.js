
import { test, expect } from "@playwright/test";

const URL = "https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-radios";
const pageTitle = "Practice Playground · Playwright Automation Practice";

 const expected = ["Male","Female","Non-binary / Prefer not to say"];

test.beforeEach('Handle radio button scenario', async ({ page }) => 
    {
        await test.step('Navigate to Application', async () => 
            {
                await page.goto(URL);
            });

        await test.step('Verify page title', async () => 
            {
                await expect(page).toHaveTitle(pageTitle);
            });
    });

test('Verify radio section', async ({ page }) => 
    {
        await test.step('Verify radio section', async () => 
        {
            const heading = page.locator('#section-radios h2');

            await expect(heading).toBeVisible();
            await expect(heading).toContainText('Radio Buttons');
        });

    await test.step('Verify radio button labels', async () => 
        {
            const radioLabels = page.locator('#section-radios fieldset label');

            const actual = await radioLabels.allInnerTexts();

            expect(actual).toEqual(expected);
         });

    await test.step('Verify all radio buttons are unchecked', async () => 
        {
            const radioButtons = page.locator('#section-radios input[type="radio"]');

            await expect(radioButtons).toHaveCount(3);

            const checkedCount = await radioButtons.evaluateAll
            (
            buttons => buttons.filter(button => button.checked).length
            );

            expect(checkedCount).toBe(0);
        });

    await test.step('Select Male radio button', async () => 
        {
          await page.getByRole('radio', { name: 'Male',exact:true}).check();
        });

            // checked assertions 
         await test.step('Verify Male radio button is checked', async () => 
            {
                await expect(page.getByRole('radio', { name: 'Male',exact:true })).toBeChecked();
       });

});
