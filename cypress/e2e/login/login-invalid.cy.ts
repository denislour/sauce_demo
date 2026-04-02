/// <reference types="cypress" />

describe('Login - Invalid Credentials', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('should show error message with invalid credentials', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)

    // Step 2: Enter invalid username
    cy.get('[data-test="username"]').type('invalid_user');

    // Step 3: Enter invalid password
    cy.get('[data-test="password"]').type('wrong_password');

    // Step 4: Click the Login button
    cy.get('[data-test="login-button"]').click();

    // Expected Results
    // - User remains on the login page
    cy.url().should('include', '/');

    // - Error message is displayed
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and(
        'contain',
        'Username and password do not match any user in this service'
      );

    // - Error message container has a close button
    cy.get('.error-button').should('exist');
  });
});
