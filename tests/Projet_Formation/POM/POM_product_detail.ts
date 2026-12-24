import { Page, Locator } from '@playwright/test';

// POM de la fiche d'un produit
export class productDetailPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly backLink: Locator;
    readonly notFoundTitle: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByTestId('product-detail-add-to-cart');
        this.backLink = page.getByTestId('product-detail-back-link');
        // Affiché quand le produit n'existe pas
        this.notFoundTitle = page.getByRole('heading', { name: 'Produit non trouvé' });
    }

    // Ouvrir directement la fiche d'un produit
    async goto(id: number) {
        await this.page.goto(`/product/${id}`);
    }
}
