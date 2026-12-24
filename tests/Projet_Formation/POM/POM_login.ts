import { Page, Locator } from '@playwright/test';

// POM de la page Connexion
export class loginPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;
    readonly forgotPasswordLink: Locator;
    readonly forgotForm: Locator;
    readonly forgotSubmitButton: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByTestId('login-email-input');
        this.passwordInput = page.getByTestId('login-password-input');
        this.submitButton = page.getByTestId('login-submit-button');
        // Affiché quand le serveur refuse la connexion
        this.errorMessage = page.getByText('Email ou mot de passe incorrect', { exact: true });
        // Mot de passe oublié
        this.forgotPasswordLink = page.getByTestId('forgot-password-link');
        this.forgotForm = page.getByTestId('forgot-password-form');
        this.forgotSubmitButton = page.getByTestId('forgot-submit-button');
    }

    // Ouvrir la page de connexion
    async goto() {
        await this.page.goto('/auth');
    }

    // Remplir l'email et le mot de passe, puis valider
    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}