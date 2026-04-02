/// <reference types="cypress" />
/// <reference path="../../user_stories/login/US005-login-error-user.md" />

// US005: Login with Error User
// Implements: user_stories/login/US005-login-error-user.md

describe('Login - Error User', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('should login with error_user successfully', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)
    
    // Step 2: Enter username
    cy.get('[data-test="username"]').type('error_user')
    
    // Step 3: Enter password
    cy.get('[data-test="password"]').type('secret_sauce')
    
    // Step 4: Click the Login button
    cy.get('[data-test="login-button"]').click()
    
    // Expected Results
    // - User is redirected to the inventory page
    cy.url().should('include', '/inventory.html')
    
    // - Login completes without error
    cy.get('[data-test="error"]').should('not.exist')
    
    // - Products should be visible on the inventory page
    cy.get('.inventory_list').should('exist')
    cy.get('.inventory_item').should('have.length.greaterThan', 0)
    
    // Note: User may encounter error states during subsequent operations
    // Error states during checkout/cart operations would be tested in separate feature-specific tests
  })
})
