import { test, expect } from '@playwright/test';

//Submit sans selection
test('Submit sans selection', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-submit').click();
  await page.getByTestId('error-framework').isVisible();
  await page.getByTestId('error-languages').isVisible();
  await page.getByTestId('error-level').isVisible();
});

//Submit only framework selected
test('Submit only framework selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-framework').selectOption('cypress');
  await expect(page.getByTestId('select-framework')).toHaveValue('cypress');
  await page.getByTestId('select-submit').click();
  await page.getByTestId('error-languages').isVisible();
  await page.getByTestId('error-level').isVisible();
});

//Submit one languages selected
test('Submit one language selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-languages').selectOption('TypeScript');
  await expect(page.getByTestId('language-option-typescript')).toBeVisible();
  await page.getByTestId('select-submit').click();
  await page.getByTestId('error-framework').isVisible();
  await page.getByTestId('error-level').isVisible();
});

//Submit Two languages selected
test('Submit two languages selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-languages').selectOption(['TypeScript', 'JavaScript']);
  await expect(page.getByTestId('language-option-typescript')).toBeVisible();
  await expect(page.getByTestId('language-option-javascript')).toBeVisible();
  await page.getByTestId('select-submit').click();
  await page.getByTestId('error-framework').isVisible();
  await page.getByTestId('error-level').isVisible();
});

//Submit only level selected
test('Submit only level selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-level').click();
  await page.getByTestId('level-option-intermediaire').click();
  await expect(page.getByTestId('select-level')).toBeVisible();
  await page.getByTestId('select-submit').click();
  await page.getByTestId('error-framework').isVisible();
  await page.getByTestId('error-languages').isVisible();
});

//Reinitialisation du formulaire
test('Reset form', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-framework').selectOption('cypress');
  await expect(page.getByTestId('select-framework')).toHaveValue('cypress');
  await page.getByTestId('select-languages').selectOption(['TypeScript', 'JavaScript']);
  await expect(page.getByTestId('language-option-typescript')).toBeVisible();
  await expect(page.getByTestId('language-option-javascript')).toBeVisible();
  await page.getByTestId('select-level').click();
  await page.getByTestId('level-option-intermediaire').click();
  await expect(page.getByTestId('select-level')).toBeVisible();
  await page.getByTestId('select-reset').click();
  await page.getByTestId('select-framework').isVisible();
  await page.getByTestId('select-languages').isVisible();
  await page.getByTestId('select-level').isVisible();
});

//Validation du formulaire
test('Validate form', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/select-dropdowns');
  await page.getByTestId('select-framework').selectOption('cypress');
  await expect(page.getByTestId('select-framework')).toHaveValue('cypress');
  await page.getByTestId('select-languages').selectOption(['TypeScript', 'JavaScript']);
  await expect(page.getByTestId('language-option-typescript')).toBeVisible();
  await expect(page.getByTestId('language-option-javascript')).toBeVisible();
  await page.getByTestId('select-level').click();
  await page.getByTestId('level-option-intermediaire').click();
  await expect(page.getByTestId('select-level')).toBeVisible();
  await page.getByTestId('select-submit').click();
  await page.getByTestId('form-success').isVisible();
});
