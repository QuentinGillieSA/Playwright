import { Page, Locator, expect } from '@playwright/test';

// Class representing the Shipping Page in the application
export class shippingPage {
    readonly page: Page;
    readonly Name: Locator;
    readonly shippingAddressInput: Locator;
    readonly shippingCityInput: Locator;
    readonly shippingZipInput: Locator
    readonly submitButton: Locator;

// Constructor for initializing the Shipping Page
constructor(page: Page) {
    this.page = page;
    this.Name = page.getByTestId('checkout-name');
    this.shippingAddressInput = page.getByTestId('checkout-address');
    this.shippingCityInput = page.getByTestId('checkout-city');
    this.shippingZipInput = page.getByTestId('checkout-zip');
    this.submitButton = page.getByTestId('checkout-next');
}

// Method to fill in the shipping address
async fillShippingAddress(name: string, address: string, city: string, zip: string) {
    await this.Name.fill(name);
    await this.shippingAddressInput.fill(address);
    await this.shippingCityInput.fill(city);
    await this.shippingZipInput.fill(zip);
}}