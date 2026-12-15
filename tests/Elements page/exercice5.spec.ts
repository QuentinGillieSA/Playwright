import { test, expect } from '@playwright/test';
    const name = 'John Doe';
    const email = 'john.doe@example.com';
    const password = 'Password123!';
    const badPassword = 'passwor';
    const longPassword = 'ThisIsAVeryLongPasswordThatExceedsTheLimit1234567890';

//Champs vides
test('Blank fields', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-password-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
});

//Only name filled
test('Only name filled', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-password-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
});

//Only email filled
test('Only email filled', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-password-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
});

//Only good password filled
test('Only good password filled', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-password').fill(password);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-confirmPassword-error')).toBeVisible();
});

//Only bad password filled
test('Only bad password filled', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-password').fill(badPassword);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-password-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
});

//Only checkbox filled
test('Only checkbox filled', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-terms').check();
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-password-error')).toBeVisible(); 
});

//Full name and email filled, password and checkbox empty
test('Full name and email filled, password and checkbox empty', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-password-error')).toBeVisible(); 
});

//Full name and password filled, email and checkbox empty
test('Full name and password filled, email and checkbox empty', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-password').fill(password);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-confirmPassword-error')).toBeVisible();
});

//Full name and checkbox filled, email and password empty
test('Full name and checkbox filled, email and password empty', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-terms').check();
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-email-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-password-error')).toBeVisible();
});

//Full name, email and password filled, checkbox empty
test('Full name, email and password filled, checkbox empty', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-password').fill(password);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
    await expect(page.getByTestId('registration-confirmPassword-error')).toBeVisible();
});

//Full name, email and password filled and confirmed, checkbox empty
test('Full name, email and password filled and confirmed, checkbox empty', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-password').fill(password);
    await page.getByTestId('registration-confirmPassword').fill(password);
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-terms-error')).toBeVisible(); 
});

//Create account with all fields filled
test('Create account with all fields filled', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-password').fill(password);
    await page.getByTestId('registration-confirmPassword').fill(password);
    await page.getByTestId('registration-terms').check();
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-email-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-password-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-confirmPassword-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-terms-error')).not.toBeVisible();
    await page.waitForTimeout(2000); // Attendre 2 secondes pour que le message de succès apparaisse
    await expect(page.getByTestId('registration-success')).toBeVisible();
});

//Create account with password don't match
test('Create account with password don\'t match', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-password').fill(password);
    await page.getByTestId('registration-confirmPassword').fill(badPassword);
    await page.getByTestId('registration-terms').check();
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-email-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-password-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-confirmPassword-error')).toBeVisible();
    await expect(page.getByTestId('registration-terms-error')).not.toBeVisible();
});

//Password longer than 25 characters
test('Create account with password longer than 25 characters', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/registration-form');
    await page.getByTestId('registration-name').fill(name);
    await page.getByTestId('registration-email').fill(email);
    await page.getByTestId('registration-password').fill(longPassword);
    await page.getByTestId('registration-confirmPassword').fill(longPassword);
    await page.getByTestId('registration-terms').uncheck();
    await page.getByTestId('registration-submit').click();
    await expect(page.getByTestId('registration-name-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-email-error')).not.toBeVisible();
    await expect(page.getByTestId('registration-terms-error')).toBeVisible();
});