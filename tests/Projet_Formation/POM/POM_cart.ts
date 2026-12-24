import { Page, Locator } from '@playwright/test';

// POM de la page Panier
// Pas de goto() : recharger la page vide le panier, il faut y aller avec menu.goToCart()
export class cartPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly emptyMessage: Locator;
    readonly clearButton: Locator;
    readonly checkoutButton: Locator;
    readonly total: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.emptyMessage = page.getByRole('heading', { name: 'Votre panier est vide' });
        this.clearButton = page.getByTestId('clear-cart-button');
        this.checkoutButton = page.getByTestId('checkout-button');
        // '..' remonte à la ligne entière : « Total 349.98 € »
        this.total = page.getByText('Total', { exact: true }).locator('..');
    }

    // Désigner la quantité d'un produit
    quantity(id: number) {
        return this.page.getByTestId(`quantity-${id}`);
    }

    // Augmenter la quantité d'un produit (+)
    async increaseQuantity(id: number) {
        await this.page.getByTestId(`increase-quantity-${id}`).click();
    }

    // Diminuer la quantité d'un produit (-)
    async decreaseQuantity(id: number) {
        await this.page.getByTestId(`decrease-quantity-${id}`).click();
    }

    // Supprimer un produit du panier
    async removeItem(id: number) {
        await this.page.getByTestId(`remove-item-${id}`).click();
    }

    // Vider tout le panier
    async clear() {
        await this.clearButton.click();
    }

    // Passer au paiement
    async checkout() {
        await this.checkoutButton.click();
    }
}