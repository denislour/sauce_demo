/**
 * LoginPage Page Object for SauceDemo
 * Handles all login page interactions using data-testid selectors
 */
export class LoginPage {
  // Selectors using data-testid attributes
  private readonly usernameInput = '[data-testid="username"]';
  private readonly passwordInput = '[data-testid="password"]';
  private readonly loginButton = '[data-testid="login-button"]';
  private readonly errorMessage = '[data-testid="error"]';

  /**
   * Visit the login page
   */
  visit(): void {
    cy.visit('/');
  }

  /**
   * Enter username into the username field
   * @param username - The username to enter
   */
  enterUsername(username: string): void {
    cy.get(this.usernameInput).should('be.visible');
    cy.get(this.usernameInput).clear();
    cy.get(this.usernameInput).type(username);
  }

  /**
   * Enter password into the password field
   * @param password - The password to enter
   */
  enterPassword(password: string): void {
    cy.get(this.passwordInput).should('be.visible');
    cy.get(this.passwordInput).clear();
    cy.get(this.passwordInput).type(password);
  }

  /**
   * Click the login button
   */
  clickLogin(): void {
    cy.get(this.loginButton).click();
  }

  /**
   * Perform full login with username and password
   * @param username - The username to login with
   * @param password - The password to login with
   */
  login(username: string, password: string): void {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  /**
   * Get the error message element
   */
  getErrorMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.errorMessage);
  }

  /**
   * Check if error message is visible
   */
  isErrorVisible(): Cypress.Chainable<boolean> {
    return cy.get(this.errorMessage).isVisible();
  }

  /**
   * Clear username field
   */
  clearUsername(): void {
    cy.get(this.usernameInput).clear();
  }

  /**
   * Clear password field
   */
  clearPassword(): void {
    cy.get(this.passwordInput).clear();
  }

  /**
   * Verify login button is visible
   */
  isLoginButtonVisible(): Cypress.Chainable<boolean> {
    return cy.get(this.loginButton).isVisible();
  }

  /**
   * Verify username input is visible
   */
  isUsernameInputVisible(): Cypress.Chainable<boolean> {
    return cy.get(this.usernameInput).isVisible();
  }

  /**
   * Verify password input is visible
   */
  isPasswordInputVisible(): Cypress.Chainable<boolean> {
    return cy.get(this.passwordInput).isVisible();
  }
}

// Export singleton instance for convenience
export const loginPage = new LoginPage();
