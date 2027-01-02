import { test, expect } from "@playwright/test"

let URL = "https://www.playwrightautomation.com/practice.html#section-datepicker-multical"
let pageTitle = "Practice Playground · Playwright Automation Practice"

test.only('Handle multiple calenders', async ({ page }) => {
    await page.goto(URL);

    await expect(page).toHaveTitle(pageTitle);

    await expect(page.locator('#section-datepicker-multical h2')).toBeVisible();

    let cal = await page.locator('#dp-multi-range-label').textContent();
    console.log(cal)

    let regex = /[a-z]/
    let matchYear = regex.test(cal);
    console.log(matchYear)

    let myTripStartMonth = "Jan 2027 – Mar 2027"

    if (cal.trim() === myTripStartMonth) {
        let months = page.locator('#section-datepicker-multical .dp-cal-tbl')
        let sdays = months.nth(0).locator('tbody td');
        await expect(sdays.first()).toBeVisible();
        let scount = await sdays.count();

        for (let i = 0; i < scount; i++) {
            let day = await sdays.nth(i).textContent();
            if (day.trim() === "15") {
                await sdays.nth(i).click();
                break;
            }
        }
        let endDays = months.nth(1).locator('tbody td');
        await expect(endDays.first()).toBeVisible();
        let ecount = await endDays.count();

        for (let i = 0; i < ecount; i++) {
            let day = await endDays.nth(i).textContent();
            if (day.trim() === "28") {
                await endDays.nth(i).click();
                break;
            }
        }



    }




})