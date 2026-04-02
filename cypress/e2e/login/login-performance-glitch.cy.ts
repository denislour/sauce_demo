/// <reference types="cypress" />
/// <reference path="../../user_stories/login/US004-login-performance-glitch-user.md" />

// US004: Login with Performance Glitch User
// Implements: user_stories/login/US004-login-performance-glitch-user.md

describe('Login - Performance Glitch User', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('should login with performance_glitch_user despite slower performance', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)

    // Step 2: Enter username
    cy.get('[data-test="username"]').type('performance_glitch_user');

    // Step 3: Enter password
    cy.get('[data-test="password"]').type('secret_sauce');

    // Step 4: Click the Login button
    cy.get('[data-test="login-button"]').click();

    // Step 5: Wait for the inventory page to load (increased timeout for performance glitch)
    // Expected Results
    // - User is redirected to the inventory page after login
    cy.url().should('include', '/inventory.html', { timeout: 10000 });

    // - Login completes despite slower performance
    cy.get('[data-test="error"]').should('not.exist');

    // - Products should be visible on the inventory page
    cy.get('.inventory_list', { timeout: 10000 }).should('exist');
    cy.get('.inventory_item', { timeout: 10000 }).should(
      'have.length.greaterThan',
      0
    );

    // Note: Page loading times may be longer than usual for this user
  });
});
