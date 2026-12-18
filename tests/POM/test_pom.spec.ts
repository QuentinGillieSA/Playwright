import { test, expect } from '@playwright/test';
import { shippingPage } from './shipping';
import { paymentPage } from './payment';
import { reviewPage } from './review';

declare const process: { env: Record<string, string | undefined> };

//login on missionplaywright.fr before each test
test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await page.getByTestId('login-link').click();
    await page.getByTestId('login-email').fill(process.env.LOGIN_EMAIL!);
    await page.getByTestId('login-password').fill(process.env.LOGIN_PASSWORD!);
    await page.getByTestId('login-submit').click();
    await expect(page.getByTestId('login-submit')).toBeHidden(); 
    await page.getByTestId('account-menu-trigger').click();
});

//Using the Page Object Model (POM) design pattern to create a test for the shipping page
test('Shipping Page Test', async ({ page }) => {
    const shipping = new shippingPage(page);
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.fillShippingAddress('John Doe', '123 Main St', 'Anytown', '12345');
    await shipping.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
});

//Using the Page Object Model (POM) design pattern to create a test for the payment page
test('Payment Page Test', async ({ page }) => {
    const shipping = new shippingPage(page);
    const payment = new paymentPage(page);
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.fillShippingAddress('John Doe', '123 Main St', 'Anytown', '12345');
    await shipping.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await payment.fillPaymentDetails('4111111111111111', '12/25', '123');
    await payment.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 3 of 3: Review');
});

//Using the Page Object Model (POM) design pattern to create a test for the complete checkout process
test('Complete Checkout Process Test', async ({ page }) => {
    const shipping = new shippingPage(page);
    const payment = new paymentPage(page);
    const review = new reviewPage(page);

    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.fillShippingAddress('John Doe', '123 Main St', 'Anytown', '12345');
    await shipping.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');

    await payment.fillPaymentDetails('4111111111111111', '12/25', '123');
    await payment.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 3 of 3: Review');

    await expect(page.getByTestId('checkout-review-shipping')).toHaveText('John Doe, 123 Main St, Anytown 12345');
    await expect(page.getByTestId('checkout-review-payment')).toHaveText('Card ending in 1111');
});

//Using the Page Object Model (POM) design pattern to create a test for the complete checkout process with back navigation
test('Complete Checkout Process with Back Navigation Test', async ({ page }) => {
    const shipping = new shippingPage(page);
    const payment = new paymentPage(page);
    const review = new reviewPage(page);

    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.fillShippingAddress('John Doe', '123 Main St', 'Anytown', '12345');
    await shipping.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await payment.fillPaymentDetails('4111111111111111', '12/25', '123');
    await payment.backButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 1 of 3: Shipping');
    await expect(shipping.Name).toHaveValue('John Doe');
    await expect(shipping.shippingAddressInput).toHaveValue('123 Main St');
    await expect(shipping.shippingCityInput).toHaveValue('Anytown');
    await expect(shipping.shippingZipInput).toHaveValue('12345');
    await shipping.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await expect(payment.CardNumber).toHaveValue('4111111111111111');
    await expect(payment.expiryDate).toHaveValue('12/25');
    await expect(payment.securityCode).toHaveValue('123');
});

//Submit button click on shipping page
test('Submit button click on shipping page', async ({ page }) => {
    const shipping = new shippingPage(page);
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.submitButton.click();
    await expect(page.getByTestId('checkout-name-error')).toBeVisible();
    await expect(page.getByTestId('checkout-address-error')).toBeVisible();
    await expect(page.getByTestId('checkout-city-error')).toBeVisible();
    await expect(page.getByTestId('checkout-zip-error')).toBeVisible();
});

//Wrong card number input on payment page
test('Wrong card number input on payment page', async ({ page }) => {
    const shipping = new shippingPage(page);
    const payment = new paymentPage(page);
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.fillShippingAddress('John Doe', '123 Main St', 'Anytown', '12345');
    await shipping.submitButton.click();
    await payment.fillPaymentDetails('123', '12/25', '123');
    await payment.submitButton.click();
    await expect(page.getByTestId('checkout-card-error')).toBeVisible();
    await expect(page.getByTestId('checkout-card-error')).toHaveText('Must be 16 digits');
});

//Wrong security code input on payment page
test('Wrong security code input on payment page', async ({ page }) => {
    const shipping = new shippingPage(page);
    const payment = new paymentPage(page);
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await shipping.fillShippingAddress('John Doe', '123 Main St', 'Anytown', '12345');
    await shipping.submitButton.click();
    await payment.fillPaymentDetails('4111111111111111', '12/25', '12');
    await payment.submitButton.click();
    await expect(page.getByTestId('checkout-cvv-error')).toBeVisible();
    await expect(page.getByTestId('checkout-cvv-error')).toHaveText('Must be 3 digits');
});