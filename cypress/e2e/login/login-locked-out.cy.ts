/// <reference types="cypress" />
/// <reference path="../../user_stories/login/US002-login-locked-out-user.md" />

// US002: Login with Locked Out User
// Implements: user_stories/login/US002-login-locked-out-user.md

describe('Login - Locked Out User', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('should show error message when logging in with locked_out_user', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)
    
    // Step 2: Enter username
    cy.get('[data-test="username"]').type('locked_out_user')
    
    // Step 3: Enter password
    cy.get('[data-test="password"]').type('secret_sauce')
    
    // Step 4: Click the Login button
    cy.get('[data-test="login-button"]').click()
    
    // Expected Results
    // - User remains on the login page
    cy.url().should('eq', 'https://www.saucedemo.com/')
    
    // - Error message is displayed with text: "Sorry, this user has been locked out."
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out.')
    
    // - Error message container has a close button
    cy.get('.error-button').should('exist')
    
    // - User cannot proceed to the inventory page
    cy.url().should('not.include', '/inventory.html')
  })
})
