import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-frame-single"
let pageTitle = "Practice Playground · Playwright Automation Practice"


test('Handle Nested Framework', async ({ page }) => {
    //Navigation
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    // verify Header title visible or not
    await expect(page.locator('#section-frame-advanced h2')).toBeVisible();
    // store framelocator
    const travelFrame = page.frameLocator('iframe#frame-feedback');
    await travelFrame.locator('#feedback-name').fill('Amol');
    await travelFrame.locator('#feedback-email').fill('Tester113@gmail.com');

    // this is nested again one more iframe locator is there 
    const nestediframe = travelFrame.locator('iframe#frame-travel-prefs').contentFrame();

    await nestediframe.getByRole('Radio', { name: 'Business' }).check();
    await expect(nestediframe.getByRole('Radio', { name: 'Business' })).toBeChecked();


    // verify submit enquery button is enable
    const submitButton = travelFrame.getByRole('button', { name: 'Submit Enquiry' });
    await expect(submitButton).toBeEnabled();
    await submitButton.click();



})