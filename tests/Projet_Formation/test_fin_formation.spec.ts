import { test , expect } from '../Projet_Formation/fixture'

//Tag @smoke : les tests essentiels, à lancer avec --grep "@smoke"

//Check home page
test('Check home page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('header-logo')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'La technologie qui simplifie' })).toBeVisible();
    await expect(page.getByTestId('hero-cta-button')).toBeVisible();
    await expect(page.locator('section').filter({ hasText: 'Explorez nos catégoriesDes' })).toBeVisible();
    await expect(page.locator('div').filter({ hasText: 'Pourquoi choisir TechHub ?' }).nth(2)).toBeVisible();
    await expect(page.locator('section').filter({ hasText: 'Ce que disent nos clientsDes' })).toBeVisible();
    await expect(page.getByText('Prêt à équiper votre quotidien ?Rejoignez plus de 10 000 clients satisfaits et')).toBeVisible();
});

//Navigation à travers le site
test('Navigation à travers le site', async ({ page, menu }) => {
    await test.step('Ouvrir la page d\'accueil', async () => {
        await page.goto('/');
        await expect(menu.logo).toBeVisible();
    });

    await test.step('Aller sur Produits', async () => {
        await menu.goToProducts();
        await expect(page).toHaveURL('/products');
    });

    await test.step('Aller sur le panier', async () => {
        await menu.goToCart();
        await expect(page).toHaveURL('/cart');
    });

    await test.step('Aller sur Contact', async () => {
        await menu.goToContact();
        await expect(page).toHaveURL('/contact');
    });

    await test.step('Aller sur About', async () => {
        await menu.goToAbout();
        await expect(page).toHaveURL('/about');
    });

    await test.step('Revenir à l\'accueil', async () => {
        await menu.goToHome();
        await expect(page).toHaveURL('/');
    });

    await test.step('Aller sur la connexion', async () => {
        await menu.goToLogin();
        await expect(page).toHaveURL('/auth');
    });
});

//Test de connexion
test('Connexion réussie', { tag: '@smoke' }, async ({ page, loginPage, menu }) => {
    await test.step('Ouvrir la page de connexion', async () => {
        await loginPage.goto();
    });

    await test.step('Se connecter', async () => {
        await loginPage.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);
    });

    await test.step('Vérifier que je suis connecté', async () => {
        await expect(page).toHaveURL('/');
        await expect(menu.userMenuButton).toBeVisible();
    });
});

//Test de déconnexion
test('Déconnexion', async ({ loginPage, menu }) => {
    await loginPage.goto();
    await loginPage.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);
    await menu.logout();
    await expect(menu.loginButton).toBeVisible();
    await expect(menu.userMenuButton).toBeHidden();
});

//Test de connexion avec un compte inconnu
test('Connexion refusée', async ({ loginPage, fakeUser }) => {
    await loginPage.goto();
    await loginPage.login(fakeUser.email, fakeUser.password);
    await expect(loginPage.errorMessage).toBeVisible();
});

//Test Page produits
test('Ajouter des produits au panier', { tag: '@smoke' }, async ({ products, menu }) => {
    await test.step('Ouvrir le catalogue', async () => {
        await products.goto();
        await expect(products.productCards).toHaveCount(12);
    });

    await test.step('Ajouter deux produits', async () => {
        await products.addToCart(1);
        await products.addToCart(3);
    });

    await test.step('Vérifier le compteur du panier', async () => {
        await expect(menu.cartCount).toHaveText('2');
    });
});

//Test du tri des produits
test('Trier par prix croissant', async ({ products }) => {
    await products.goto();
    await products.sortBy('Prix croissant');
    await expect(products.productCards.first()).toContainText('Station de Charge Qi');
});

//Test d'un produit qu'on ne peut pas ajouter au panier
test('Produit en rupture de stock', async ({ products }) => {
    await products.goto();
    await expect(products.productCard(12)).toContainText('Rupture de stock');
    await expect(products.addToCartButton(12)).toBeDisabled();
});

//Test Page panier
test.describe('Panier', () => {
    //Avant chaque test : mettre 2 produits dans le panier
    test.beforeEach(async ({ products, menu }) => {
        await products.goto();
        await products.addToCart(1);
        await products.addToCart(3);
        await menu.goToCart();
    });

    //Quantité, compteur du menu et total mis à jour
    test('Modifier la quantité', async ({ cart, menu }) => {
        await cart.increaseQuantity(1);
        await expect(cart.quantity(1)).toHaveText('2');
        await expect(menu.cartCount).toHaveText('3');
        await expect(cart.total).toContainText('549.97 €');
    });

    //Le produit supprimé disparaît, l'autre reste
    test('Supprimer un produit', async ({ cart }) => {
        await cart.removeItem(1);
        await expect(cart.quantity(1)).toBeHidden();
        await expect(cart.quantity(3)).toBeVisible();
    });

    //Le panier affiche le message « vide »
    test('Vider le panier', async ({ cart }) => {
        await cart.clear();
        await expect(cart.emptyMessage).toBeVisible();
    });
});


//Test Page livraison et paiement
test.describe('Livraison', () => {
    //Avant chaque test : se connecter, ajouter un produit et aller à la livraison
    test.beforeEach(async ({ loginPage, menu, products, cart, shipping }) => {
        await loginPage.goto();
        await loginPage.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);
        await expect(menu.userMenuButton).toBeVisible();

        await products.goto();
        await products.addToCart(1);
        await menu.goToCart();

        await cart.checkout();

        //Le site remplit le formulaire avec le profil du compte : attendre qu'il ait fini, sinon il écrase ce qu'on tape
        await expect(shipping.emailInput).not.toHaveValue('');
    });

    //Livraison valide : on arrive au paiement
    test('Remplir la livraison', async ({ page, shipping, fakeUser }) => {
        await shipping.fillShippingAddress(fakeUser);
        await shipping.submit();
        await expect(page.getByTestId('payment-form')).toBeVisible();
    });

    //Prénom vide : le formulaire reste affiché (on le vide, car le profil l'a déjà rempli)
    test('Champs obligatoires', async ({ shipping }) => {
        await shipping.firstNameInput.clear();
        await shipping.submit();
        await expect(shipping.firstNameInput).toBeFocused();
        await expect(shipping.form).toBeVisible();
    });

    //Parcours complet jusqu'à la confirmation (crée une vraie commande)
    test('Commande complète', { tag: '@smoke' }, async ({ page, shipping, payment, menu, fakeUser }) => {
        await test.step('Remplir la livraison', async () => {
            await shipping.fillShippingAddress(fakeUser);
            await shipping.submit();
        });

        await test.step('Payer', async () => {
            await payment.fillPaymentDetails('4242424242424242', `${fakeUser.firstName} ${fakeUser.lastName}`, '12/30', '123');
            await payment.submit();
        });

        await test.step('Vérifier la confirmation', async () => {
            await expect(payment.confirmationTitle).toBeVisible();
            await expect(payment.orderNumber).toHaveText(/^#TH-/);
            await expect(menu.cartCount).toBeHidden();
        });

        await test.step('Retrouver la commande dans le compte', async () => {
            const numero = (await payment.orderNumber.innerText()).replace('#TH-', '').toLowerCase();
            await page.getByTestId('track-order-button').click();
            await page.getByTestId('account-tab-orders').click();
            await expect(page.getByTestId(`account-order-toggle-${numero}`)).toBeVisible();
        });
    });

    //Paiement vide : le formulaire reste affiché
    test('Paiement vide', async ({ shipping, payment, fakeUser }) => {
        await shipping.fillShippingAddress(fakeUser);
        await shipping.submit();
        await payment.submit();
        await expect(payment.cardNumberInput).toBeFocused();
        await expect(payment.form).toBeVisible();
    });
});

//Test Erreur à l'inscription
const casErreur = [
    { cas: 'nom trop court', name: 'J', email: 'jean@example.com', password: 'Test1234', confirm: 'Test1234', message: 'Le nom doit contenir au moins 2 caractères' },
    { cas: 'email invalide', name: 'Jean Dupont', email: 'jean@test', password: 'Test1234', confirm: 'Test1234', message: 'Adresse email invalide' },
    { cas: 'mot de passe trop court', name: 'Jean Dupont', email: 'jean@example.com', password: '12345', confirm: '12345', message: 'Le mot de passe doit contenir au moins 6 caractères' },
    { cas: 'mots de passe différents', name: 'Jean Dupont', email: 'jean@example.com', password: 'Test1234', confirm: 'Autre1234', message: 'Les mots de passe ne correspondent pas' },
];

test.describe('Inscription refusée', () => {
    //Un test par ligne du tableau
    for (const { cas, name, email, password, confirm, message } of casErreur) {
        test(cas, async ({ signupPage }) => {
            await signupPage.goto();
            await signupPage.signup(name, email, password, confirm);
            await expect(signupPage.form).toContainText(message);
        });
    }
});

//Test Erreur de connexion
const erreursConnexion = [
    { cas: 'email vide', email: '', password: 'Test1234', message: 'Adresse email invalide' },
    { cas: 'email invalide', email: 'jean@test', password: 'Test1234', message: 'Adresse email invalide' },
    { cas: 'mot de passe vide', email: 'jean@example.com', password: '', message: 'Le mot de passe doit contenir au moins 6 caractères' },
    { cas: 'mot de passe trop court', email: 'jean@example.com', password: '12345', message: 'Le mot de passe doit contenir au moins 6 caractères' },
];

test.describe('Erreurs de connexion', () => {
    //Un test par ligne du tableau
    for (const { cas, email, password, message } of erreursConnexion) {
        test(cas, async ({ page, loginPage }) => {
            await loginPage.goto();
            await loginPage.login(email, password);
            await expect(page.getByTestId('login-form')).toContainText(message);
        });
    }
});

//Test de commande sans connexion
test('Commander sans être connecté', async ({ page, products, menu, cart }) => {
    await products.goto();
    await products.addToCart(1);
    await menu.goToCart();
    await cart.checkout();
    await expect(page.getByRole('heading', { name: 'Connexion requise' })).toBeVisible();
});

//Test Page contact
test('Envoyer un message de contact', async ({ contact, fakeUser }) => {
    await contact.goto();
    await contact.fillContactForm(`${fakeUser.firstName} ${fakeUser.lastName}`, fakeUser.email, 'Question sur ma commande', 'Bonjour, où en est ma livraison ?');
    await contact.submitButton.click();
    await expect(contact.successMessage).toBeVisible();
});

//Test Contact avec tous les champs vides
test('Contact avec champs vides', async ({ contact }) => {
    await contact.goto();
    await contact.submitButton.click();
    await expect(contact.nameInput).toBeFocused();
    await expect(contact.successMessage).toBeHidden();
});

//Test des filtres de la page produits
test.describe('Filtres', () => {
    //Avant chaque test : ouvrir le catalogue et les filtres
    test.beforeEach(async ({ products }) => {
        await products.goto();
        await products.openFilters();
    });

    test('Filtrer par catégorie', async ({ products }) => {
        await products.filterBy('Gaming');
        await expect(products.productCards).toHaveCount(3);
    });

    test('Filtrer par prix', async ({ products }) => {
        await products.filterBy('Moins de 100€');
        await expect(products.productCards).toHaveCount(2);
    });

    //Aucun produit Gaming ne coûte moins de 100€
    test('Filtres sans résultat', async ({ products }) => {
        await products.filterBy('Gaming');
        await products.filterBy('Moins de 100€');
        await expect(products.productCards).toHaveCount(0);
        await expect(products.noResultMessage).toBeVisible();
    });
});

//Test d'une catégorie ouverte depuis la page d'accueil
test('Catégorie depuis l\'accueil', async ({ page, products }) => {
    await page.goto('/');
    await page.getByTestId('category-link-gaming').click();
    await expect(page).toHaveURL('/products?category=gaming');
    await expect(products.productCards).toHaveCount(3);
});

//Test de la fiche produit
test('Ajouter au panier depuis la fiche produit', async ({ page, products, productDetail, menu }) => {
    await products.goto();
    await products.openProduct(1);
    await expect(page).toHaveURL('/product/1');
    await productDetail.addToCartButton.click();
    await expect(menu.cartCount).toHaveText('1');
    await productDetail.backLink.click();
    await expect(page).toHaveURL('/products');
});

//Test de la fiche d'un produit en rupture de stock
test('Fiche produit en rupture de stock', async ({ productDetail }) => {
    await productDetail.goto(12);
    await expect(productDetail.addToCartButton).toBeDisabled();
});

//Test d'un produit qui n'existe pas
test('Produit inexistant', async ({ productDetail }) => {
    await productDetail.goto(999);
    await expect(productDetail.notFoundTitle).toBeVisible();
});

//Test d'une adresse qui n'existe pas
test('Page inconnue', async ({ page }) => {
    await page.goto('/page-inconnue');
    await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
});

//Test du panier : descendre la quantité à 0 supprime le produit
test('Quantité à zéro', async ({ products, menu, cart }) => {
    await products.goto();
    await products.addToCart(1);
    await menu.goToCart();
    await cart.decreaseQuantity(1);
    await expect(cart.emptyMessage).toBeVisible();
});

//Test de la page compte sans connexion : renvoi vers la connexion
test('Compte sans être connecté', async ({ page }) => {
    await page.goto('/account');
    await expect(page).toHaveURL('/auth');
});

//Test du mot de passe oublié sans email
test('Mot de passe oublié sans email', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.forgotPasswordLink.click();
    await loginPage.forgotSubmitButton.click();
    await expect(loginPage.forgotForm).toContainText('Veuillez entrer une adresse email valide');
});

//Test sur un écran de téléphone
test.describe('Mobile', () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test('Menu mobile', async ({ page, menu }) => {
        await page.goto('/');
        await expect(menu.desktopNav).toBeHidden();
        await menu.mobileMenuButton.click();
        await page.getByRole('banner').getByRole('link', { name: 'Produits' }).click();
        await expect(page).toHaveURL('/products');
    });
});

//Anomalie connue : le panier se vide au rechargement (test.fail = échec attendu)
test('Garder le panier après rechargement', async ({ page, products, menu }) => {
    test.fail();
    await products.goto();
    await products.addToCart(1);
    await expect(menu.cartCount).toHaveText('1');
    await page.reload();
    await expect(menu.cartCount).toHaveText('1');
});
