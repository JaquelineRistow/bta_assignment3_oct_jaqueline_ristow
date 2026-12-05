import LoginPage from '../pages/LoginPage';
import CatalogPage from '../pages/CatalogPage';
import CartPage from '../pages/CartPage';

describe('Cart Tests', () => {

    beforeEach(() => {
        cy.visit('/login');
    });

    it('TC3 - Add Mango to Cart',()=>{
        cy.fixture('users').then((users)=>{
            LoginPage.login(
                users.standardUser.username,
                users.standardUser.password
            );
            CatalogPage.addMangoToCart();
            CatalogPage.openCart();
            CartPage.verifyMangoIsInCart();
            CartPage.verifyMangoPrice('$9.99');
        })
    })
});