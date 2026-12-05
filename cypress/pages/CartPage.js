class CartPage {

    verifyMangoIsInCart() {
    cy.get('.min-w-0 > .font-display').should('be.visible');
}

    verifyMangoPrice(expectedPrice) {
    cy.get('[data-testid="line-total-mango"]')
        .should('contain', expectedPrice);
}

    proceedToCheckout() {
        cy.get('[data-test="checkout-button"]').click();
}

    fillFullName(fullName) {
    cy.get('[data-test="full-name"]').type(fullName);
}

    fillEmail(email) {
    cy.get('[data-test="email"]').type(email);
}

    fillAddress(address) {
    cy.get('[data-test="address"]').type(address);
}

    placeOrder() {
    cy.get('[data-test="place-order-button"]').click();
}

    verifyOrderConfirmation() {
    cy.get('[data-testid="order-confirmation"]')
        .should('be.visible');
}

    verifyOrderTotal(expectedTotal) {
    cy.get('[data-testid="order-total"]')
        .should('contain', expectedTotal);
}
}

export default new CartPage();