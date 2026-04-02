/// <reference types="cypress" />

describe('Login - Valid Credentials', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('should login successfully with valid username and password', () => {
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
  })
})
