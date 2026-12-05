class CatalogPage {

    verifyMangoIsVisible() {
        cy.get('[data-testid="product-card-mango"] > .flex > [data-testid="product-name"]')
            .should('be.visible');
    }

    addMangoToCart() {
        cy.get('[data-test="add-to-cart-mango"]').click();
    }

    openCart() {
        cy.get('[data-testid="nav-cart"]').click();
}
}

export default new CatalogPage();