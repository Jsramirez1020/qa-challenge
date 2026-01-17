describe('Automatización flujo de compra - SauceDemo', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.fixture('user').as('user');
    });

    it('AUT-001 - Login exitoso', function () {
        cy.get('#user-name').type(this.user.username);
        cy.get('#password').type(this.user.password);
        cy.get('#login-button').click();
        cy.url().should('include', '/inventory.html');
    });

    it('AUT-002 - Visualización de productos', function () {
        cy.login(this.user.username, this.user.password);
        cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });

    it('AUT-003 - Agregar producto al carrito', function () {
        cy.login(this.user.username, this.user.password);
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_badge').should('contain', '1');
    });

    it('AUT-004 - Proceso de checkout', function () {
        cy.login(this.user.username, this.user.password);
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();
        cy.url().should('include', 'checkout-step-one.html');
    });

    it('AUT-005 - Finalización de compra', function () {
        cy.login(this.user.username, this.user.password);
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();

        cy.get('[data-test="firstName"]').type(this.user.firstName);
        cy.get('[data-test="lastName"]').type(this.user.lastName);
        cy.get('[data-test="postalCode"]').type(this.user.zip);
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="finish"]').click();

        cy.contains('Thank you for your order').should('be.visible');
    });

    it('AUT-006 - Regresión: login después de compra', function () {
        cy.login(this.user.username, this.user.password);
        cy.get('#react-burger-menu-btn').click();
        cy.get('#logout_sidebar_link').click();

        cy.get('#user-name').should('be.visible');
        cy.login(this.user.username, this.user.password);
        cy.url().should('include', '/inventory.html');
    });

    afterEach(function () {
        const testName = this.currentTest.title.replace(/ /g, '_');
        cy.screenshot(`EVIDENCIA_${testName}`);
    });


});






