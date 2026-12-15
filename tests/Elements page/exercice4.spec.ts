import { test, expect } from '@playwright/test';

//Uplaoder un fichier
test('Upload a file', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/file-upload');
    const inputFichier = page.getByTestId('file-input');
    await inputFichier.setInputFiles('C:\\Users\\quent\\Downloads\\test_upload.jpg');
    await expect(page.getByTestId('file-progress-test_upload.jpg')).toBeVisible();
});

//Uplaoder un fichier avec un bouton
test('Upload a file with a button', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/file-upload');
    const inputFichier = page.getByTestId('file-input-visible');
    await inputFichier.setInputFiles('C:\\Users\\quent\\Downloads\\test_upload.jpg');
    await expect(page.getByTestId('file-progress-test_upload.jpg')).toBeVisible();
});

//Uplaoder multi fichiers
test('Upload multiple files', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/file-upload');
    const inputFichier = page.getByTestId('file-input-visible');
    await inputFichier.setInputFiles(['C:\\Users\\quent\\Downloads\\test_upload.jpg', 'C:\\Users\\quent\\Downloads\\sample.pdf']);
    await expect(page.getByTestId('file-progress-test_upload.jpg')).toBeVisible();
    await expect(page.getByTestId('file-progress-sample.pdf')).toBeVisible();
});

//Supprimer un fichier
test('Delete a file', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/file-upload');
    const inputFichier = page.getByTestId('file-input-visible');
    await inputFichier.setInputFiles('C:\\Users\\quent\\Downloads\\test_upload.jpg');
    await expect(page.getByTestId('file-progress-test_upload.jpg')).toBeVisible();
    await page.getByTestId('file-remove-test_upload.jpg').click();
    await expect(page.getByTestId('file-progress-test_upload.jpg')).not.toBeVisible();
});

//Autre type de fichier
test('Another Type of File who don\'t fit the criteria', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/file-upload');
    const inputFichier = page.getByTestId('file-input-visible');
    await inputFichier.setInputFiles('C:\\Users\\quent\\Downloads\\842164__aardsreal__water-drip-free.wav');
    await expect(page.getByTestId('file-upload-error')).toBeVisible();
});

//Fichier trop lourd
test('File Too Large', async ({ page }) => {
    await page.goto('https://practice.missionplaywright.fr/exercises/file-upload');
    const inputFichier = page.getByTestId('file-input-visible');
    await inputFichier.setInputFiles('C:\\Users\\quent\\Downloads\\5-mb-example-file.pdf');
    await expect(page.getByTestId('file-upload-error')).toBeVisible();
});