import { test as base } from '@playwright/test';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
// Les POM du projet
import { contactPageProject } from '../Projet_Formation/POM/POM_contact';
import { paymentPageProject } from '../Projet_Formation/POM/POM_payment';
import { shippingPageProject } from '../Projet_Formation/POM/POM_shipping';
import { menuProject } from '../Projet_Formation/POM/POM_menu';
import { loginPageProject } from '../Projet_Formation/POM/POM_login';
import { productsPageProject } from '../Projet_Formation/POM/POM_products';
import { cartPageProject } from '../Projet_Formation/POM/POM_cart';
import { signupPageProject } from '../Projet_Formation/POM/POM_signup';
import { productDetailPageProject } from '../Projet_Formation/POM/POM_product_detail';

// Les données du faux utilisateur
type FakeUser = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    city: string;
    zip: string;
    adress: string;
    phone: string;
};

// Liste des fixtures : le nom doit être identique ici, plus bas, et entre { } dans le test
const test = base.extend<{ fakeUser: FakeUser , contact: contactPageProject, payment: paymentPageProject, menu: menuProject, loginPage: loginPageProject, products: productsPageProject, cart: cartPageProject, shipping: shippingPageProject, signupPage: signupPageProject, productDetail: productDetailPageProject}>({
    // Faux utilisateur créé avec Faker, différent à chaque test
    fakeUser: async ({}, use) => {
      const user: FakeUser = {
          firstName: faker.person.firstName(),
          lastName: faker.person.lastName(),
          email: faker.internet.email(),
          password: faker.internet.password(),
          city: faker.location.city(),
          zip: faker.location.zipCode(),
          adress: faker.location.streetAddress(),
          phone: faker.phone.number()
      };
      await use(user);
    },
    // Page Contact
    contact: async ({ page }, use) => {    
        await use(new contactPageProject(page));
    },
    // Page Paiement
    payment: async ({ page }, use) => {
        await use(new paymentPageProject(page));
    },
    // Menu du haut
    menu: async ({ page }, use) => {
        await use(new menuProject(page));
    },
    // Page Connexion
    loginPage: async ({ page }, use) => {
        await use(new loginPageProject(page));
    },
    // Page Produits
    products: async ({ page }, use) => {
        await use(new productsPageProject(page));
    },
    // Page Panier
    cart: async ({ page }, use) => {
        await use(new cartPageProject(page));
    },
    // Page Livraison
    shipping: async ({ page }, use) => {
        await use(new shippingPageProject(page));
    },
    // Page Inscription
    signupPage: async ({ page }, use) => {
        await use(new signupPageProject(page));
    },
    // Fiche produit
    productDetail: async ({ page }, use) => {
        await use(new productDetailPageProject(page));
    }
});

// À importer dans les tests à la place de @playwright/test
export { test, expect };