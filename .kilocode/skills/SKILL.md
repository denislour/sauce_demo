# Cypress Skills & Best Practices

This document outlines Cypress testing patterns, best practices, and guidelines for this project.

## Setup and Configuration

### cypress.config.ts

```typescript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.ts',
  },
  env: {
    // Environment-specific variables
  },
  retries: {
    runMode: 2,
    openMode: 0,
  },
});
```

### Key Configuration Options

- **`baseUrl`**: Pre-configured base URL for all tests
- **`viewportWidth/Height`**: Standard viewport for consistent screenshots
- **`video`**: Set to `false` to reduce CI storage
- **`retries`**: Retry failed tests in CI environments

---

## Custom Commands Pattern

### Creating Custom Commands

In [`cypress/support/commands.ts`](cypress/support/commands.ts):

```typescript
// Login command with typed credentials
Cypress.Commands.add('login', (username: string, password: string) => {
  cy.visit('/');
  cy.get('#user-name').type(username);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
});

// Custom assertion command
Cypress.Commands.add(
  'shouldContainText',
  { prevSubject: 'element' },
  (subject, text) => {
    cy.wrap(subject).should('contain', text);
  }
);
```

### Using Custom Commands

```typescript
// In your test file
cy.login('standard_user', 'secret_sauce');
cy.get('.inventory_list').should('be.visible');
```

---

## Cypress Intercept Pattern

### Stubbing API Responses

```typescript
// Intercept and mock a response
cy.intercept('GET', '/api/inventory-items', {
  statusCode: 200,
  body: [
    { id: 1, name: 'Sauce Labs Backpack', price: 29.99 },
    { id: 2, name: 'Sauce Labs Bike Light', price: 9.99 },
  ],
}).as('getInventory');

// Wait for the intercepted request
cy.wait('@getInventory').then((interception) => {
  expect(interception.response?.statusCode).to.eq(200);
});
```

### Network Error Handling

```typescript
cy.intercept('POST', '/api/checkout', {
  statusCode: 500,
  body: { error: 'Server error' },
}).as('checkoutError');

cy.get('#checkout-button').click();
cy.wait('@checkoutError');
cy.get('.error-message').should('contain', 'Server error');
```

---

## Best Practices for Selectors

### Selector Priority (Best to Worst)

1. **`data-cy` attributes** (recommended)

   ```html
   <button data-cy="add-to-cart">Add to Cart</button>
   ```

   ```typescript
   cy.get('[data-cy="add-to-cart"]').click();
   ```

2. **`data-testid` attributes**

   ```typescript
   cy.get('[data-testid="submit-button"]').click();
   ```

3. **Semantic selectors** (button, input, form)

   ```typescript
   cy.get('button[type="submit"]').click();
   cy.get('form[action="/login"]').should('be.visible');
   ```

4. **Text content**

   ```typescript
   cy.contains('Submit').click();
   cy.get('h1').contains('Dashboard');
   ```

5. **CSS classes** (use with caution)

   ```typescript
   cy.get('.btn-primary').click();
   ```

6. **ID selectors**
   ```typescript
   cy.get('#login-button').click();
   ```

### Avoid Fragile Selectors

```typescript
// ❌ BAD - Fragile selectors
cy.get('.inventory_item:nth-child(2) .price');
cy.get('div > div > span:nth-child(3)');

// ✅ GOOD - Stable selectors
cy.get('[data-cy="product-price"]');
cy.get('[data-testid="sauce-labs-backpack-price"]');
```

---

## Common Pitfalls

### 1. Improper Waiting

```typescript
// ❌ BAD - Hard-coded waits
cy.wait(5000);

// ✅ GOOD - Use built-in waiting
cy.get('.success-message', { timeout: 10000 }).should('be.visible');

// ✅ BEST - Wait for specific conditions
cy.wait('@apiResponse').its('response.statusCode').should('eq', 200);
```

### 2. Forgetting `should()` After Action

```typescript
// ❌ BAD - No assertion after action
cy.get('#username').type('standard_user');

// ✅ GOOD - Chain assertion
cy.get('#username').type('standard_user').should('have.value', 'standard_user');
```

### 3. Nested Async Calls

```typescript
// ❌ BAD - Nested then() calls
cy.get('#user').then(($user) => {
  $user.click();
  cy.get('#menu').then(($menu) => {
    $menu.should('be.visible');
  });
});

// ✅ GOOD - Flat chain
cy.get('#user').click();
cy.get('#menu').should('be.visible');
```

### 4. Acting on Hidden Elements

```typescript
// ❌ BAD - Acting on hidden elements
cy.get('.loading-spinner').type('text'); // Might fail

// ✅ GOOD - Wait for element to be actionable
cy.get('#input-field').should('be.enabled').type('text');
```

---

## Playwright MCP Patterns

For visual testing, accessibility checks, and debugging, use the Playwright MCP server.

### Visual Testing

```typescript
// Take screenshot for visual comparison
await page.goto('https://www.saucedemo.com/inventory.html');
await page.snapshot(); // Captures accessibility tree
await page.screenshot({ path: 'visual-test.png', fullPage: true });
```

### Accessibility Testing

```typescript
// Get accessibility snapshot
await page.goto('https://www.saucedemo.com');
const snapshot = await page.snapshot();

// Analyze accessible names
const buttons = snapshot.findAll({ role: 'button' });
buttons.forEach((button) => {
  console.log(`Button: ${button.name}`);
});
```

### Debugging with Playwright

```typescript
// Navigate and interact
await page.goto('https://www.saucedemo.com');

// Take screenshot on error
await page.evaluate(() => {
  window.onerror = () => {
    console.log('Error occurred!');
  };
});

// Check console messages
const consoleMessages = await page.consoleMessages();
consoleMessages.forEach((msg) => console.log(msg.text()));

// Network monitoring
const requests = await page.networkRequests();
requests.forEach((req) => {
  console.log(`${req.method} ${req.url}`);
});
```

### Browser Automation

```typescript
// Fill form fields
await page.fillForm({
  fields: [
    {
      name: 'Username',
      type: 'textbox',
      ref: 'user-name',
      value: 'standard_user',
    },
    {
      name: 'Password',
      type: 'textbox',
      ref: 'password',
      value: 'secret_sauce',
    },
  ],
});

// Click and navigate
await page.click('text=LOGIN');
await page.waitForURL('**/inventory.html');
```

---

## Testing Best Practices

### 1. Page Object Pattern

```typescript
// In cypress/pages/LoginPage.ts
export class LoginPage {
  visit() {
    cy.visit('/');
  }

  login(username: string, password: string) {
    cy.get('#user-name').type(username);
    cy.get('#password').type(password);
    cy.get('#login-button').click();
  }

  getErrorMessage() {
    return cy.get('[data-testid="error-message"]');
  }
}

// Usage
import { LoginPage } from '../pages/LoginPage';

const loginPage = new LoginPage();
loginPage.visit();
loginPage.login('standard_user', 'secret_sauce');
```

### 2. Test Data Management

```typescript
// Use fixture files
cy.fixture('users').then((users) => {
  const validUser = users.valid;
  cy.login(validUser.username, validUser.password);
});

// Environment variables
cy.get('@user').then((user) => {
  expect(user.role).to.eq('admin');
});
```

### 3. Descriptive Test Names

```typescript
// ❌ BAD - Unclear test name
it('login test', () => { ... });

// ✅ GOOD - Descriptive test name
it('should display error message when logging in with locked out user', () => {
  cy.login('locked_out_user', 'secret_sauce');
  cy.get('.error-message').should('contain', 'locked out');
});
```

### 4. Single Responsibility

```typescript
// ❌ BAD - Multiple assertions in one test
it('full checkout flow', () => {
  // Login
  // Add items
  // Checkout
  // Fill form
  // Complete order
  // Verify confirmation
});

// ✅ GOOD - Focused tests
it('should add item to cart', () => { ... });
it('should display cart badge with item count', () => { ... });
it('should complete checkout form', () => { ... });
it('should display order confirmation', () => { ... });
```

### 5. Test Isolation

```typescript
beforeEach(() => {
  // Clean up state before each test
  cy.clearCookies();
  cy.clearLocalStorage();
});

afterEach(() => {
  // Logout or clean up after each test
  cy.get('#logout-link').click({ force: true });
});
```

---

## Additional Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Playwright MCP](https://github.com/microsoft/playwright)
