import CartPage from '../pages/CartPage';
import CatalogPage from '../pages/CatalogPage';

describe('Checkout Tests', () => {

    beforeEach(() => {
    cy.fixture('users').then((users) => {
        cy.loginByApi(
            users.standardUser.username,
            users.standardUser.password
        );
    });
});

    it('TC4 - Successful Checkout', () => {
    cy.fixture('users').then((users) => {
    CatalogPage.addMangoToCart();
    CatalogPage.openCart();
    CartPage.proceedToCheckout();

    CartPage.fillFullName(users.checkoutDetails.fullName);
    CartPage.fillEmail(users.checkoutDetails.email);
    CartPage.fillAddress(users.checkoutDetails.address);

    CartPage.placeOrder();
    CartPage.verifyOrderConfirmation();
    CartPage.verifyOrderTotal('$2.99');
    });
    });
});