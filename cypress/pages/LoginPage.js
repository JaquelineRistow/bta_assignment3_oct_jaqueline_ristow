class LoginPage {
    
    login(username, password) {
        cy.get('[data-test="username"]').type(username);
        cy.get('[data-test="password"]').type(password);
        cy.get('[data-test="login-button"]').click();
    }
    verifyLoginError() {
        cy.get('[data-testid="login-error"]').should('be.visible');
    }
}

export default new LoginPage();



