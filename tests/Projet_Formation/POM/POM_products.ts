import { Page, Locator } from '@playwright/test';

// POM de la page Produits
export class productsPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly productCards: Locator;
    readonly sortSelect: Locator;
    readonly filterButton: Locator;
    readonly noResultMessage: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.productCards = page.getByTestId(/^product-card-/);   // toutes les cartes
        this.sortSelect = page.getByRole('combobox');
        this.filterButton = page.getByRole('button', { name: 'Filtres' });
        // Affiché quand aucun produit ne correspond aux filtres
        this.noResultMessage = page.getByText('Aucun produit ne correspond à vos critères.');
    }

    // Désigner la carte d'un produit, exemple : productCard(3)
    productCard(id: number) {
        return this.page.getByTestId(`product-card-${id}`);
    }

    // Désigner le bouton d'ajout au panier d'un produit
    addToCartButton(id: number) {
        return this.page.getByTestId(`add-to-cart-${id}`);
    }

    // Ouvrir la page Produits
    async goto() {
        await this.page.goto('/products');
    }

    // Ajouter un produit au panier
    async addToCart(id: number) {
        await this.addToCartButton(id).click();
    }

    // Ouvrir la fiche d'un produit
    async openProduct(id: number) {
        await this.productCard(id).click();
    }

    // Ouvrir le panneau des filtres
    async openFilters() {
        await this.filterButton.click();
    }

    // Choisir un filtre, exemple : filterBy('Gaming') ou filterBy('Moins de 100€')
    async filterBy(option: string) {
        await this.page.getByRole('button', { name: option, exact: true }).click();
    }

    // Trier la liste, exemple : sortBy('Prix croissant')
    async sortBy(option: string) {
        await this.sortSelect.selectOption(option);
    }
}