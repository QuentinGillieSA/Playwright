import { Page, Locator } from '@playwright/test';

// POM du menu du haut (présent sur presque toutes les pages)
export class menuProject {
    // Liste des éléments du menu
    readonly page: Page;
    readonly logo: Locator;
    readonly homeLink: Locator;
    readonly productsLink: Locator;
    readonly aboutLink: Locator;
    readonly contactLink: Locator;
    readonly cartLink: Locator;
    readonly loginButton: Locator;
    readonly cartCount: Locator;
    readonly userMenuButton: Locator;
    readonly logoutButton: Locator;
    readonly desktopNav: Locator;
    readonly mobileMenuButton: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.logo = page.getByTestId('header-logo');
        this.homeLink = page.getByTestId('nav-link-home');
        this.productsLink = page.getByTestId('nav-link-products');
        this.aboutLink = page.getByTestId('nav-link-about');
        this.contactLink = page.getByTestId('nav-link-contact');
        this.cartLink = page.getByTestId('cart-link');
        this.loginButton = page.getByTestId('login-button');
        // Visible seulement si le panier contient au moins un produit
        this.cartCount = page.getByTestId('cart-count');
        // Visible seulement quand on est connecté
        this.userMenuButton = page.getByTestId('user-menu-button');
        this.logoutButton = page.getByTestId('logout-button');
        // Le menu normal est remplacé par un bouton sur petit écran
        this.desktopNav = page.getByTestId('desktop-nav');
        this.mobileMenuButton = page.getByTestId('mobile-menu-button');
    }

    // Aller sur la page d'accueil
    async goToHome() {
        await this.homeLink.click();
    }

    // Aller sur la page Produits
    async goToProducts() {
        await this.productsLink.click();
    }

    // Aller sur la page À propos
    async goToAbout() {
        await this.aboutLink.click();
    }

    // Aller sur la page Contact
    async goToContact() {
        await this.contactLink.click();
    }

    // Aller sur le panier
    async goToCart() {
        await this.cartLink.click();
    }

    // Se déconnecter (menu du compte, puis Déconnexion)
    async logout() {
        await this.userMenuButton.click();
        await this.logoutButton.click();
    }

    // Aller sur la page de connexion
    async goToLogin() {
        await this.loginButton.click();
    }
}