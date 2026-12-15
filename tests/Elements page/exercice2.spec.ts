import { test, expect } from '@playwright/test';

//Checkbox tout cocher
test('All checkboxes selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/checkboxes');
  await page.getByTestId('select-all').click();
  await page.getByTestId('checkbox-submit').click();
  await page.getByTestId('checkbox-error').isVisible();
});

//Checkbox tout décocher
test('No checkboxes selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/checkboxes');
  await page.getByTestId('select-all').click();
  await page.getByTestId('deselect-all').click();
  await page.getByTestId('checkbox-submit').click();
  await page.getByTestId('checkbox-error').isVisible();
});

//Checkbox 1 coche
test('One checkbox selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/checkboxes');
  await page.getByTestId('checkbox-html').check();
  expect(await page.getByTestId('checkbox-html')).toBeChecked();
  await page.getByTestId('selection-count').isVisible();  
  await page.getByTestId('checkbox-submit').click(); 
  await page.getByTestId('checkbox-success').isVisible();
});

//Checkbox 2 coche
test('Two checkboxes selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/checkboxes');
  await page.getByTestId('checkbox-html').check();
  expect(await page.getByTestId('checkbox-html')).toBeChecked();
  await page.getByTestId('selection-count').isVisible();
  await page.getByTestId('checkbox-cypress').check();  
  expect(await page.getByTestId('checkbox-cypress')).toBeChecked();
  await page.getByTestId('selection-count').isVisible();
  await page.getByTestId('checkbox-cypress').uncheck();  
  expect(await page.getByTestId('checkbox-cypress')).not.toBeChecked();
  await page.getByTestId('selection-count').isVisible(); 
  await page.getByTestId('checkbox-cypress').check();  
  expect(await page.getByTestId('checkbox-cypress')).toBeChecked();
  await page.getByTestId('selection-count').isVisible(); 
  await page.getByTestId('checkbox-submit').click(); 
  await page.getByTestId('checkbox-success').isVisible();
});

//Checkbox supérieur à 4 coche
test('More than four checkboxes selected', async ({ page }) => {
  await page.goto('https://practice.missionplaywright.fr/exercises/checkboxes');
  await page.getByTestId('checkbox-html').check();
  expect(await page.getByTestId('checkbox-html')).toBeChecked();  
  await page.getByTestId('checkbox-cypress').check();
  expect(await page.getByTestId('checkbox-cypress')).toBeChecked();  
  await page.getByTestId('checkbox-playwright').check();
  expect(await page.getByTestId('checkbox-playwright')).toBeChecked();
  await page.getByTestId('checkbox-selenium').check();
  expect(await page.getByTestId('checkbox-selenium')).toBeChecked();
  await page.getByTestId('checkbox-javascript').check();
  expect(await page.getByTestId('checkbox-javascript')).toBeChecked();
  await page.getByTestId('selection-count').isVisible();
  await page.getByTestId('checkbox-submit').click(); 
  await page.getByTestId('checkbox-error').isVisible();
});