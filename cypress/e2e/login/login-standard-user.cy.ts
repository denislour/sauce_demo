/// <reference types="cypress" />
/// <reference path="../../user_stories/login/US001-login-valid-standard-user.md" />

// US001: Login with Valid Standard User
// Implements: user_stories/login/US001-login-valid-standard-user.md

describe('Login - Standard User', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('should login successfully with standard_user credentials', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)
    
    // Step 2: Enter username
    cy.get('[data-test="username"]').type('standard_user')
    
    // Step 3: Enter password
    cy.get('[data-test="password"]').type('secret_sauce')
    
    // Step 4: Click the Login button
    cy.get('[data-test="login-button"]').click()
    
    // Expected Results
    // - User is redirected to the inventory page
    cy.url().should('include', '/inventory.html')
    
    // - The page title should be "Swag Labs"
    cy.title().should('eq', 'Swag Labs')
    
    // - No error messages should be displayed
    cy.get('[data-test="error"]').should('not.exist')
    
    // - Products should be visible on the inventory page
    cy.get('.inventory_list').should('exist')
    cy.get('.inventory_item').should('have.length.greaterThan', 0)
  })
})
