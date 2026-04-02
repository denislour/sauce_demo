/// <reference types="cypress" />

describe('Cart - Add Item', () => {
  beforeEach(() => {
    // Login first
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    
    // Verify we're on the inventory page
    cy.url().should('include', '/inventory.html')
  })

  it('should add item to cart from inventory page', () => {
    // Step 1: Locate the product "Sauce Labs Backpack"
    // The inventory item has id: item_4_0
    
    // Step 2: Click the "Add to cart" button for this product
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    
    // Expected Results
    // - The button changes to "Remove"
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('exist')
    
    // - The shopping cart badge shows number "1"
    cy.get('.shopping_cart_badge').should('have.text', '1')
    
    // - The cart icon displays the item count
    cy.get('.shopping_cart_link .shopping_cart_badge').should('exist')
  })
})
