import { test, expect } from '../Fixture/Fixture'
import { faker } from '@faker-js/faker';

const name = faker.person.fullName();
const address = faker.location.streetAddress();
const city = faker.location.city();
const zip = faker.location.zipCode();
const card = faker.string.numeric(16);
const expiry = faker.date.future().toLocaleDateString('en-US', { month: '2-digit', year: '2-digit' });
const cvv = faker.string.numeric(3);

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
test('Shipping Page Test Faker', async ({ page, ship }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(name, address, city, zip);
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
});

//Using the Page Object Model (POM) design pattern to create a test for the payment page
test('Payment Page Test Faker', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(name, address, city, zip);
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await pay.fillPaymentDetails(card, expiry, cvv);
    await pay.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 3 of 3: Review');
});

//Using the Page Object Model (POM) design pattern to create a test for the complete checkout process
test('Complete Checkout Process Test Faker', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(name, address, city, zip);
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');

    await pay.fillPaymentDetails(card, expiry, cvv);
    await pay.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 3 of 3: Review');

    await expect(page.getByTestId('checkout-review-shipping'))
        .toHaveText(`${name}, ${address}, ${city} ${zip}`);
});

//Using the Page Object Model (POM) design pattern to create a test for the complete checkout process with back navigation
test('Complete Checkout Process with Back Navigation Test Faker', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(name, address, city, zip);
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await pay.fillPaymentDetails(card, expiry, cvv);
    await pay.backButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 1 of 3: Shipping');
    await expect(ship.Name).toHaveValue(name);
    await expect(ship.shippingAddressInput).toHaveValue(address);
    await expect(ship.shippingCityInput).toHaveValue(city);
    await expect(ship.shippingZipInput).toHaveValue(zip);
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await expect(pay.CardNumber).toHaveValue(card);
    await expect(pay.expiryDate).toHaveValue(expiry);
    await expect(pay.securityCode).toHaveValue(cvv);
});

//Submit button click on shipping page
test('Submit button click on shipping page', async ({ page, ship }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-name-error')).toBeVisible();
    await expect(page.getByTestId('checkout-address-error')).toBeVisible();
    await expect(page.getByTestId('checkout-city-error')).toBeVisible();
    await expect(page.getByTestId('checkout-zip-error')).toBeVisible();
});

//Wrong card number input on payment page
test('Wrong card number input on payment page', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(faker.person.fullName(), faker.location.streetAddress(), faker.location.city(), faker.location.zipCode());
    await ship.submitButton.click();
    await pay.fillPaymentDetails(faker.string.numeric(10), expiry, cvv);
    await pay.submitButton.click();
    await expect(page.getByTestId('checkout-card-error')).toBeVisible();
    await expect(page.getByTestId('checkout-card-error')).toHaveText('Must be 16 digits');
});

//Wrong security code input on payment page
test('Wrong security code input on payment page', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(faker.person.fullName(), faker.location.streetAddress(), faker.location.city(), faker.location.zipCode());
    await ship.submitButton.click();
    await pay.fillPaymentDetails('4111111111111111', '12/25', '12');
    await pay.submitButton.click();
    await expect(page.getByTestId('checkout-cvv-error')).toBeVisible();
    await expect(page.getByTestId('checkout-cvv-error')).toHaveText('Must be 3 digits');
});