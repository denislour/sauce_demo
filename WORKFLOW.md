# User Story Workflow

This document describes the workflow for creating and implementing tests from user stories.

## User Story File Format

Each user story file (`.md`) should follow this structure:

```markdown
# US{id} - {Story Title}

## Description

Brief description of the user story.

## Pre-conditions

List of conditions that must be met before starting the test.

## Steps

1. Step-by-step instructions
2. Each step should be clear and actionable
3. Include specific values when needed

## Expected Results

- List of expected outcomes
- Be specific about what should happen
```

### Example User Story

```markdown
# US001 - Login with Valid Credentials

## Description

User should be able to login successfully with valid username and password.

## Pre-conditions

- User has a valid account (username: `standard_user`, password: `secret_sauce`)
- User is on the login page

## Steps

1. Navigate to the login page
2. Enter username: `standard_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button

## Expected Results

- User is redirected to the inventory page
- The URL should be `https://www.saucedemo.com/inventory.html`
- The page title should be "Swag Labs"
- No error messages should be displayed
```

## Test Spec File Naming Convention

Test spec files should follow the format:

```
{feature}-{scenario}.cy.ts
```

Examples:

- `login-valid.cy.ts` - Valid login scenario
- `login-invalid.cy.ts` - Invalid login scenario
- `add-to-cart.cy.ts` - Add item to cart scenario
- `checkout-flow.cy.ts` - Checkout process scenario

## Directory Structure

```
project/
├── user_stories/
│   ├── login/
│   │   ├── US001-login-with-valid-credentials.md
│   │   └── US002-login-with-invalid-credentials.md
│   ├── cart/
│   │   └── US003-add-item-to-cart.md
│   └── checkout/
│       └── US004-checkout-flow.md
│
├── cypress/e2e/specs/
│   ├── login/
│   │   ├── login-valid.cy.ts
│   │   └── login-invalid.cy.ts
│   ├── cart/
│   │   └── add-to-cart.cy.ts
│   └── checkout/
│       └── checkout-flow.cy.ts
```

## Workflow: From User Story to Test

### Step 1: Read the User Story

1. Open the corresponding `.md` file in `user_stories/`
2. Review the description, pre-conditions, steps, and expected results
3. Understand the test scenario completely

### Step 2: Detect Elements with Playwright MCP

1. Use the Playwright MCP browser tools to navigate to the application
2. Use `browser_snapshot` to capture the current page state
3. Identify the exact selectors for elements needed in the test
4. Use `browser_evaluate` if you need to inspect specific elements

### Step 3: Write the Cypress Test

1. Create a new `.cy.ts` file in the corresponding `cypress/e2e/specs/` directory
2. Follow the naming convention: `{feature}-{scenario}.cy.ts`
3. Structure the test:
   - Use `describe()` blocks to group related tests
   - Use `beforeEach()` for setup steps like login
   - Use `it()` blocks for individual test cases
4. Map each step from the user story to Cypress commands
5. Add assertions for expected results using `should()` or `expect()`

### Step 4: Verify Element Selectors

- Use `data-test` attributes when available (preferred)
- Fall back to CSS selectors or XPath if needed
- Ensure selectors are unique and reliable

## Best Practices

1. **One test file per feature/scenario**: Keep tests focused and maintainable
2. **Descriptive test names**: Use clear names that explain what is being tested
3. **Follow the user story steps**: Keep test steps aligned with the user story
4. **Include assertions**: Verify all expected outcomes from the user story
5. **Use page objects**: For complex pages, consider using page object models
6. **Keep tests independent**: Each test should be able to run independently

## Folder Structure Rules

### 1. Mirror Structure Rule

The `user_stories/` folder structure **SHOULD** mirror the `cypress/e2e/` folder structure.

This alignment ensures that:

- Each user story has a clearly corresponding test file
- Navigation between requirements and implementation is intuitive
- The codebase remains organized and predictable

**Example mapping:**

```
user_stories/login/US001-login.md → cypress/e2e/login/login.cy.ts
user_stories/cart/US003-add-item-to-cart.md → cypress/e2e/cart/add-to-cart.cy.ts
```

Feature folder names must match exactly between `user_stories/` and `cypress/e2e/`.

### 2. Naming Convention Rule

**User story filename:**

```
US{number}-{short-description}.md
```

Examples:

- `US001-login.md`
- `US002-login-invalid.md`
- `US003-add-item-to-cart.md`

**Test filename:**

```
{feature}-{scenario}.cy.ts
```

Examples:

- `login-valid.cy.ts`
- `login-invalid.cy.ts`
- `add-to-cart.cy.ts`

### 3. Traceability Rule

- **Each user story should have a corresponding test file** that implements its requirements
- **Test file should reference the user story** it implements using a comment header:

```typescript
/// <reference path="../user_stories/login/US001-login.md" />
// US001: Login with Valid Credentials
// Implements: user_stories/login/US001-login.md

describe('Login Feature', () => { ... });
```

This traceability makes it easy to:

- Find the source requirements for any test
- Verify test coverage against user stories
- Navigate between requirements and implementation bi-directionally
