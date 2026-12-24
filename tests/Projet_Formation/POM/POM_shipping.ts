import { Page, Locator } from '@playwright/test';

// Données attendues pour remplir le formulaire
type ShippingAddress = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    adress: string;
    city: string;
    zip: string;
};

// POM de la page Livraison
export class shippingPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly form: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly addressInput: Locator;
    readonly cityInput: Locator;
    readonly zipInput: Locator;
    readonly submitButton: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.form = page.getByTestId('shipping-form');
        this.firstNameInput = page.getByTestId('shipping-firstname-input');
        this.lastNameInput = page.getByTestId('shipping-lastname-input');
        this.emailInput = page.getByTestId('shipping-email-input');
        this.phoneInput = page.getByTestId('shipping-phone-input');
        this.addressInput = page.getByTestId('shipping-address-input');
        this.cityInput = page.getByTestId('shipping-city-input');
        this.zipInput = page.getByTestId('shipping-postalcode-input');
        this.submitButton = page.getByTestId('shipping-submit-button');
    }

    // Remplir les 7 champs (on peut lui donner fakeUser directement)
    async fillShippingAddress(address: ShippingAddress) {
        await this.firstNameInput.fill(address.firstName);
        await this.lastNameInput.fill(address.lastName);
        await this.emailInput.fill(address.email);
        await this.phoneInput.fill(address.phone);
        await this.addressInput.fill(address.adress);
        await this.cityInput.fill(address.city);
        await this.zipInput.fill(address.zip);
    }

    // Valider et continuer vers le paiement
    async submit() {
        await this.submitButton.click();
    }
}