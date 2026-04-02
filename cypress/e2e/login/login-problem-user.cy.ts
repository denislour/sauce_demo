/// <reference types="cypress" />
/// <reference path="../../user_stories/login/US003-login-problem-user.md" />

// US003: Login with Problem User
// Implements: user_stories/login/US003-login-problem-user.md

describe('Login - Problem User', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('should login with problem_user but may encounter known issues', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)
    
    // Step 2: Enter username
    cy.get('[data-test="username"]').type('problem_user')
    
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
    
    // Note: Known issues may be present (e.g., incorrect product images, cart behavior issues)
    // These would be tested in separate feature-specific tests
  })
})
