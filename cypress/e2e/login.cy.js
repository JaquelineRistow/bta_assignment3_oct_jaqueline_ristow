import LoginPage from '../pages/LoginPage';
import CatalogPage from '../pages/CatalogPage';

describe('Login Tests', () => {

    beforeEach(() => {
        cy.visit('/login');
    });

    it('TC1 - Successful Login', () => {
        cy.fixture('users').then((users) => {
            LoginPage.login(
                users.standardUser.username,
                users.standardUser.password
            );
            CatalogPage.verifyMangoIsVisible();
        });
    });

    it('TC2 - Invalid Login', () => {
        cy.fixture('users').then((users) => {
            LoginPage.login(
                users.wrongPasswordUser.username,
                users.wrongPasswordUser.password
            );

            LoginPage.verifyLoginError();
        });
    });

});