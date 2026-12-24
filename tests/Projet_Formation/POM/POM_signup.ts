import { Page, Locator } from '@playwright/test';

// POM de la page Inscription (même adresse que la connexion, autre onglet)
export class signupPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly signupTab: Locator;
    readonly form: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly submitButton: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.signupTab = page.getByTestId('signup-tab');
        this.form = page.getByTestId('signup-form');
        this.nameInput = page.getByTestId('signup-name-input');
        this.emailInput = page.getByTestId('signup-email-input');
        this.passwordInput = page.getByTestId('signup-password-input');
        this.confirmPasswordInput = page.getByTestId('signup-confirm-password-input');
        this.submitButton = page.getByTestId('signup-submit-button');
    }

    // Ouvrir la page, puis l'onglet « Inscription »
    async goto() {
        await this.page.goto('/auth');
        await this.signupTab.click();
    }

    // Remplir le formulaire, puis valider
    async signup(name: string, email: string, password: string, confirmPassword: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
        await this.submitButton.click();
    }
}