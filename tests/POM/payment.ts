import { Page, Locator, expect } from '@playwright/test';

// Class representing the Payment Page in the application
export class paymentPage {
    readonly page: Page;
    readonly CardNumber: Locator;
    readonly expiryDate: Locator;
    readonly securityCode: Locator;
    readonly submitButton: Locator;
    readonly backButton: Locator;

// Constructor for initializing the Payment Page
constructor(page: Page) {
    this.page = page;
    this.CardNumber = page.getByTestId('checkout-card');
    this.expiryDate = page.getByTestId('checkout-expiry');
    this.securityCode = page.getByTestId('checkout-cvv');
    this.submitButton = page.getByTestId('checkout-next');
    this.backButton = page.getByTestId('checkout-back');
};

// Method to fill in the payment details
async fillPaymentDetails(cardNumber: string, expiryDate: string, securityCode: string) {
    await this.CardNumber.fill(cardNumber);
    await this.expiryDate.fill(expiryDate);
    await this.securityCode.fill(securityCode);
}}