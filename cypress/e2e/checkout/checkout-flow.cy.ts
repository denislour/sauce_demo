/// <reference types="cypress" />

describe('Checkout - Complete Flow', () => {
  beforeEach(() => {
    // Login first
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    
    // Add item to cart
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    
    // Go to cart
    cy.get('.shopping_cart_link').click()
    
    // Verify we're on the cart page
    cy.url().should('include', '/cart.html')
  })

  it('should complete checkout process successfully', () => {
    // Step 1: Click the "Checkout" button
    cy.get('[data-test="checkout"]').click()
    
    // Step 2: Enter first name
    cy.get('[data-test="firstName"]').type('John')
    
    // Step 3: Enter last name
    cy.get('[data-test="lastName"]').type('Doe')
    
    // Step 4: Enter postal code
    cy.get('[data-test="postalCode"]').type('12345')
    
    // Step 5: Click the "Continue" button
    cy.get('[data-test="continue"]').click()
    
    // Verify we're on checkout overview page
    cy.url().should('include', '/checkout-step-two.html')
    
    // Step 6: Review order summary (verify items are listed)
    cy.get('.cart_item').should('have.length', 1)
    
    // Step 7: Click the "Finish" button
    cy.get('[data-test="finish"]').click()
    
    // Expected Results
    // - User is redirected to checkout complete page
    cy.url().should('include', '/checkout-complete.html')
    
    // - Success message is displayed
    cy.get('.complete-header')
      .should('be.visible')
      .and('have.text', 'Thank you for your order!')
    
    // - Dispatch message is shown
    cy.get('.complete-text').should('contain', 'Your order has been dispatched')
  })
})
