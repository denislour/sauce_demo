/// <reference types="cypress" />

// TypeScript declarations for custom commands
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to select elements by data-cy attribute
       * @param value - The value of the data-cy attribute
       */
      dataCy(value: string): Chainable<JQuery<HTMLElement>>;

      /**
       * Custom command for SauceDemo login
       * @param username - The username to login with
       * @param password - The password to login with
       */
      login(username: string, password: string): Chainable<void>;

      /**
       * Custom command to get element by data-testid attribute
       * @param value - The value of the data-testid attribute
       */
      getByTestId(value: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

// Custom command implementations

/**
 * Select elements by data-cy attribute
 */
Cypress.Commands.add('dataCy', (value: string) => {
  return cy.get(`[data-cy="${value}"]`);
});

/**
 * Select elements by data-testid attribute
 */
Cypress.Commands.add('getByTestId', (value: string) => {
  return cy.get(`[data-testid="${value}"]`);
});

/**
 * SauceDemo login command
 * Visits the login page and performs login with provided credentials
 */
Cypress.Commands.add('login', (username: string, password: string) => {
  cy.visit('/');
  cy.get('[data-testid="username"]').type(username);
  cy.get('[data-testid="password"]').type(password);
  cy.get('[data-testid="login-button"]').click();
});

export {};
