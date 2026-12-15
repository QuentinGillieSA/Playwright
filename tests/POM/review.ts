import { Page, Locator, expect } from '@playwright/test';

// Class representing the Review Page in the application
export class reviewPage {
    readonly page: Page;
    readonly ShippingReview: Locator;
    readonly PaymentReview: Locator;
    readonly submitButton: Locator;
    readonly backButton: Locator;

// Constructor for initializing the Review Page
constructor(page: Page) {
    this.page = page;
    this.ShippingReview = page.getByTestId('checkout-review-shipping');
    this.PaymentReview = page.getByTestId('checkout-review-payment');
    this.submitButton = page.getByTestId('checkout-submit');
    this.backButton = page.getByTestId('checkout-back');
}};
