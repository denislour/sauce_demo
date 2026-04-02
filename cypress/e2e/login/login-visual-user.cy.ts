/// <reference types="cypress" />
/// <reference path="../../user_stories/login/US006-login-visual-user.md" />

// US006: Login with Visual User
// Implements: user_stories/login/US006-login-visual-user.md

describe('Login - Visual User', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('should login with visual_user for visual testing', () => {
    // Step 1: Navigate to the login page (already done in beforeEach)
    
    // Step 2: Enter username
    cy.get('[data-test="username"]').type('visual_user')
    
    // Step 3: Enter password
    cy.get('[data-test="password"]').type('secret_sauce')
    
    // Step 4: Click the Login button
    cy.get('[data-test="login-button"]').click()
    
    // Expected Results
    // - User is redirected to the inventory page
    cy.url().should('include', '/inventory.html')
    
    // - Login completes successfully
    cy.get('[data-test="error"]').should('not.exist')
    
    // - Products should be visible on the inventory page
    cy.get('.inventory_list').should('exist')
    cy.get('.inventory_item').should('have.length.greaterThan', 0)
    
    // Note: UI elements should render correctly for screenshot comparison
    // This test can be used with visual testing tools (e.g., Applitools, Percy)
    // Example: cy.percySnapshot('Inventory Page - Visual User')
  })

  it('should capture login page screenshot for visual comparison', () => {
    // Capture screenshot of login page for visual testing
    cy.screenshot('login-page-visual-user')
    
    // Verify page elements are visible for screenshot
    cy.get('[data-test="username"]').should('be.visible')
    cy.get('[data-test="password"]').should('be.visible')
    cy.get('[data-test="login-button"]').should('be.visible')
  })
})
