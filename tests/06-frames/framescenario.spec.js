import { test, expect } from "@playwright/test"
let URL = "https://www.playwrightautomation.com/practice.html#section-frame-counting";
let pageTitle = "Practice Playground · Playwright Automation Practice";
let cards = [
    { name: 'JOHN SMITH', CardNumber: '4111 1111 1111 1111', Expiry: '12/29', CVV: '123', status: 'Approved' },
    { name: 'ALEX JOHNSON', CardNumber: '5555 5555 5555 4444', Expiry: '08/28', CVV: '456', status: 'Insufficient Balance' }
];

test.describe('frmaelocator', () => {
    test.beforeEach('Navigate to application', async ({ page }) => {
        await page.goto(URL);
        await expect(page).toHaveTitle(pageTitle);
    });
    test('Check for iframe count', async ({ page }) => {
        await expect(page.locator("#section-frame-counting h2")).toBeVisible();
        await expect(page.locator("#section-frame-counting h2")).toHaveText('Frame Counting');

        // get the coount of i frame 

        await expect(page.locator('#section-frame-counting iframe')).toHaveCount(2);
    })

    test('verify the message inside the i frames', async ({ page }) => {
        const section = page.locator('#section-frame-counting');
        const frames = section.locator('iframe');
        await expect(section).toContainText(/Iframes on this dashboard:\s*2/);



    })
    for (const card of cards) {
        test(`payment: ${card.status}`, async ({ page }) => {
            //Vericy payment gatewat header displayed
            await expect(page.locator('section#section-frame-single h2')).toBeVisible();

            let paymentFrame = page.frameLocator('iframe#frame-payment-82');

            await paymentFrame.getByRole('textbox', { name: 'CARD HOLDER' }).fill(card.name);
            await paymentFrame.getByRole('textbox', { name: 'CARD NUMBER' }).fill(card.CardNumber);
            await paymentFrame.getByRole('textbox', { name: 'EXPIRY DATE' }).fill(card.Expiry);
            await paymentFrame.getByRole('textbox', { name: 'CVV' }).fill(card.CVV);
            await paymentFrame.getByRole('button', { name: 'Pay Now' }).click();

            // now verify the playment status
            await expect(page.getByTestId('payment-status-display')).toContainText(card.status)
        })
    }



})
