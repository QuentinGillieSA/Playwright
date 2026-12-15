import test, { test as base } from '@playwright/test';
import { paymentPage } from '../POM/payment';
import { shippingPage } from '../POM/shipping';
import { reviewPage } from '../POM/review';

type Fixture = {
    pay: paymentPage;
    ship: shippingPage;
    review_fix: reviewPage;
};

const fixture = base.extend<Fixture>({
    pay: async ({ page }, use) => {
        const pay = new paymentPage(page);
        await use(pay);
    },
    ship: async ({ page }, use) => {
        const ship = new shippingPage(page);
        await use(ship);
    },
    review_fix: async ({ page }, use) => {
        const review_fix = new reviewPage(page);
        await use(review_fix);
    }
});

const expect = base.expect;

export { fixture as test, expect };