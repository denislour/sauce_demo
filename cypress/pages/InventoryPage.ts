/**
 * InventoryPage Page Object for SauceDemo
 * Handles all inventory page interactions using data-testid selectors
 */
export class InventoryPage {
  // Selectors using data-testid attributes
  private readonly inventoryList = '[data-testid="inventory-list"]';
  private readonly inventoryItem = '[data-testid="inventory-item"]';
  private readonly productSortContainer =
    '[data-testid="product-sort-container"]';
  private readonly shoppingCartLink = '[data-testid="shopping-cart-link"]';
  private readonly cartBadge = '[data-testid="cart-badge"]';
  private readonly menuButton = '[data-testid="menu-button"]';
  private readonly logoutButton = '[data-testid="logout-button"]';
  private readonly twitterLink = '[data-testid="social-twitter"]';
  private readonly facebookLink = '[data-testid="social-facebook"]';
  private readonly linkedinLink = '[data-testid="social-linkedin"]';

  /**
   * Visit the inventory page
   */
  visit(): void {
    cy.visit('/inventory.html');
  }

  /**
   * Get the inventory list element
   */
  getInventoryList(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.inventoryList);
  }

  /**
   * Get all inventory items
   */
  getInventoryItems(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.inventoryItem);
  }

  /**
   * Get the product sort container
   */
  getProductSortContainer(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.productSortContainer);
  }

  /**
   * Sort products by option value (az, za, lohi, hilo)
   * @param sortOption - The sort option to select
   */
  sortBy(sortOption: 'az' | 'za' | 'lohi' | 'hilo'): void {
    cy.get(this.productSortContainer).select(sortOption);
  }

  /**
   * Click the shopping cart link
   */
  clickShoppingCart(): void {
    cy.get(this.shoppingCartLink).click();
  }

  /**
   * Get the cart badge element
   */
  getCartBadge(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.cartBadge);
  }

  /**
   * Get the number of items in the cart
   */
  getCartItemCount(): Cypress.Chainable<number> {
    return cy.get(this.cartBadge).then(($badge) => {
      const text = $badge.text();
      return parseInt(text || '0', 10);
    });
  }

  /**
   * Click the menu button
   */
  clickMenu(): void {
    cy.get(this.menuButton).click();
  }

  /**
   * Click the logout button
   */
  clickLogout(): void {
    cy.get(this.logoutButton).click();
  }

  /**
   * Add item to cart by index
   * @param index - The index of the item to add (0-based)
   */
  addItemToCartByIndex(index: number): void {
    cy.get(this.inventoryItem)
      .eq(index)
      .find('[data-testid="add-to-cart"]')
      .click();
  }

  /**
   * Remove item from cart by index
   * @param index - The index of the item to remove (0-based)
   */
  removeItemFromCartByIndex(index: number): void {
    cy.get(this.inventoryItem)
      .eq(index)
      .find('[data-testid="remove-from-cart"]')
      .click();
  }

  /**
   * Get item title by index
   * @param index - The index of the item (0-based)
   */
  getItemTitle(index: number): Cypress.Chainable<string> {
    return cy
      .get(this.inventoryItem)
      .eq(index)
      .find('[data-testid="inventory-item-name"]')
      .invoke('text');
  }

  /**
   * Get item price by index
   * @param index - The index of the item (0-based)
   */
  getItemPrice(index: number): Cypress.Chainable<string> {
    return cy
      .get(this.inventoryItem)
      .eq(index)
      .find('[data-testid="inventory-item-price"]')
      .invoke('text');
  }

  /**
   * Verify user is on the inventory page
   */
  isOnInventoryPage(): Cypress.Chainable<boolean> {
    return cy.url().then((url) => url.includes('/inventory.html'));
  }

  /**
   * Verify inventory list is visible
   */
  isInventoryListVisible(): Cypress.Chainable<boolean> {
    return cy.get(this.inventoryList).isVisible();
  }
}

// Export singleton instance for convenience
export const inventoryPage = new InventoryPage();
