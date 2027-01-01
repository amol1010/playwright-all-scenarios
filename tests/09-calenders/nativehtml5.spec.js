import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-datepicker-native"
let pageTitle = "Practice Playground · Playwright Automation Practice"


test('Handle simple date picker', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-datepicker-native h2')).toBeVisible();


    //now click on the text box where date picker is open 
    await page.locator('input#dp-native-dob').fill("1991-12-28");
    // verify enterd date 
    await expect(page.locator('#dp-native-dob-display')).toContainText("1991-12-28")

    // now fill the passport issue date 
    await page.locator('#dp-native-issued').fill("2022-03-21");
    // verify enterd date
    await expect(page.locator('#dp-native-issued-display')).toContainText('2022-03-21')

    // verify passport expirty date 
    await page.locator('#dp-native-passport').fill('2031-12-08')
    //verify 
    await expect(page.locator('#dp-native-passport-display')).toContainText('2031-12-08');

    await expect(page.locator('#dp-native-validity')).toContainText('4 years')






})





