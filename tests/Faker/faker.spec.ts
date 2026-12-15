import { test, expect } from '../Fixture/Fixture'
import { faker } from '@faker-js/faker';

//login on missionplaywright.fr before each test
test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await page.getByTestId('login-link').click();
    await page.getByTestId('login-email').fill('quentin.gillie.sa@gmail.com');
    await page.getByTestId('login-password').fill('KXGG#BrSYFcX7$Ct');
    await page.getByTestId('login-submit').click();
    await page.getByTestId('account-menu-trigger').click();
});

//Using the Page Object Model (POM) design pattern to create a test for the shipping page
test('Shipping Page Test Faker', async ({ page, ship }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(faker.person.fullName(), faker.location.streetAddress(), faker.location.city(), faker.location.zipCode());
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
});

//Using the Page Object Model (POM) design pattern to create a test for the payment page
test('Payment Page Test Faker', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(faker.person.fullName(), faker.location.streetAddress(), faker.location.city(), faker.location.zipCode());
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await pay.fillPaymentDetails(faker.finance.creditCardNumber(), faker.date.future().toLocaleDateString(), faker.string.numeric(3));
    await pay.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 3 of 3: Review');
});

//Using the Page Object Model (POM) design pattern to create a test for the complete checkout process
test('Complete Checkout Process Test Faker', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(faker.person.fullName(), faker.location.streetAddress(), faker.location.city(), faker.location.zipCode());
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');

    await pay.fillPaymentDetails(faker.finance.creditCardNumber(), faker.date.future().toLocaleDateString(), faker.string.numeric(3));
    await pay.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 3 of 3: Review');

    await expect(page.getByTestId('checkout-review-shipping')).toHaveText('John Doe, 123 Main St, Anytown 12345');
    await expect(page.getByTestId('checkout-review-payment')).toHaveText('Card ending in 1111');
});

//Using the Page Object Model (POM) design pattern to create a test for the complete checkout process with back navigation
test('Complete Checkout Process with Back Navigation Test Faker', async ({ page, ship, pay }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/checkout-form');
    await ship.fillShippingAddress(faker.person.fullName(), faker.location.streetAddress(), faker.location.city(), faker.location.zipCode());        
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await pay.fillPaymentDetails(faker.finance.creditCardNumber(), faker.date.future().toLocaleDateString(), faker.string.numeric(3));
    await pay.backButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 1 of 3: Shipping');
    await expect(ship.Name).toHaveValue(faker.person.fullName());
    await expect(ship.shippingAddressInput).toHaveValue(faker.location.streetAddress());
    await expect(ship.shippingCityInput).toHaveValue(faker.location.city());
    await expect(ship.shippingZipInput).toHaveValue(faker.location.zipCode());
    await ship.submitButton.click();
    await expect(page.getByTestId('checkout-step-label')).toHaveText('Step 2 of 3: Payment');
    await expect(pay.CardNumber).toHaveValue(faker.finance.creditCardNumber());
    await expect(pay.expiryDate).toHaveValue(faker.date.future().toLocaleDateString());
    await expect(pay.securityCode).toHaveValue(faker.string.numeric(3));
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
    await pay.fillPaymentDetails(faker.finance.creditCardNumber(), faker.date.future().toLocaleDateString(), faker.string.numeric(3));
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