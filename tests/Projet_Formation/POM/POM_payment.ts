import { Page, Locator } from '@playwright/test';

// POM de la page Paiement et de la confirmation de commande
export class paymentPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly form: Locator;
    readonly cardNumberInput: Locator;
    readonly cardNameInput: Locator;
    readonly expiryInput: Locator;
    readonly cvvInput: Locator;
    readonly submitButton: Locator;
    readonly confirmationTitle: Locator;
    readonly orderNumber: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.form = page.getByTestId('payment-form');
        this.cardNumberInput = page.getByTestId('payment-cardnumber-input');
        this.cardNameInput = page.getByTestId('payment-cardname-input');
        this.expiryInput = page.getByTestId('payment-expiry-input');
        this.cvvInput = page.getByTestId('payment-cvv-input');
        this.submitButton = page.getByTestId('payment-submit-button');
        // Affichés après le paiement
        this.confirmationTitle = page.getByRole('heading', { name: 'Commande confirmée !' });
        this.orderNumber = page.getByTestId('order-number');
    }

    // Remplir les informations de la carte (toujours une carte de test)
    async fillPaymentDetails(cardNumber: string, cardName: string, expiry: string, cvv: string) {
        await this.cardNumberInput.fill(cardNumber);
        await this.cardNameInput.fill(cardName);
        await this.expiryInput.fill(expiry);
        await this.cvvInput.fill(cvv);
    }

    // Payer
    async submit() {
        await this.submitButton.click();
    }
}