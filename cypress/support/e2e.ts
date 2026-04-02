/// <reference types="cypress" />

// Import custom commands
import './commands';

// Add custom Cypress configurations
beforeEach(() => {
  // Reset session before each test
  cy.session(
    [],
    () => {
      // Session setup if needed
    },
    {
      cacheAcrossSpecs: true,
    }
  );
});

// Global error handler for uncaught exceptions
Cypress.on('uncaught:exception', (err, _runnable) => {
  // Prevent Cypress from failing tests on uncaught exceptions
  // that are handled by the application
  if (err.message.includes('ResizeObserver')) {
    return false;
  }
  return true;
});
