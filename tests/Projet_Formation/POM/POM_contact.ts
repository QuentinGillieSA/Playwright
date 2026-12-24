import { Page, Locator } from '@playwright/test';

// POM de la page Contact
export class contactPageProject {
    // Liste des éléments de la page
    readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly subjectInput: Locator;
    readonly messageInput: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;

    // Constructeur : où trouver chaque élément sur la page
    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.getByLabel('Nom complet');
        this.emailInput = page.getByLabel('Email');
        this.subjectInput = page.getByLabel('Sujet');
        this.messageInput = page.getByLabel('Message');
        this.submitButton = page.getByRole('button', { name: 'Envoyer le message' });
        // Affiché après l'envoi du message
        this.successMessage = page.getByText('Message envoyé !');
    }

    // Ouvrir la page Contact
    async goto() {
        await this.page.goto('/contact');
    }

    // Remplir le formulaire (sans l'envoyer)
    async fillContactForm(name: string, email: string, subject: string, message: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
    }
}