import { test, expect } from '@playwright/test';

//Test de connexion valide
test('valid login', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/login-form');
  await page.getByTestId('login-email').fill('test@example.com');
  await page.getByTestId('login-password').fill('password123');
  await page.getByTestId('login-submit').click();
  await page.getByTestId('login-success-message').isVisible();
});

//Test de connexion champ email vide
test('blank email', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/login-form');
  await page.getByTestId('login-password').fill('password123');
  await page.getByTestId('login-submit').click();
  await page.getByTestId('login-email-error').isVisible();
});

//Test de connexion champ mdp vide
test('blank password', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/login-form');
  await page.getByTestId('login-email').fill('test@example.com');
  await page.getByTestId('login-submit').click();
  await page.getByTestId('login-password-error').isVisible();
});

//Utilisation clavier
test('Keyboard usage', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/login-form');
  await page.getByTestId('login-email').fill('test@example.com');
  await page.keyboard.press('Tab');
  await page.getByTestId('login-password').fill('password123');
  await page.keyboard.press('Enter');
});

//Test de connexion invalide
test('failed login', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/login-form');
  await page.getByTestId('login-email').fill('t.com');
  await page.getByTestId('login-password').fill('pas²');
  await page.getByTestId('login-submit').click();
  await page.getByTestId('login-error-message').isVisible();
});