# Sauce Demo Cypress Testing

End-to-end testing project for the Sauce Demo web application using Cypress.

## Prerequisites

- **Node.js**: v18 or higher
- **pnpm**: Package manager (install via `npm install -g pnpm`)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

## Running Tests

### Run all tests (headless)

```bash
pnpm exec cypress run
```

### Run tests with video recording

```bash
pnpm exec cypress run --video
```

### Open Cypress Test Runner (interactive mode)

```bash
pnpm exec cypress open
```

## Project Structure

```
.
├── cypress/
│   ├── e2e/                    # Test specifications
│   │   ├── cart/               # Cart-related tests
│   │   ├── checkout/           # Checkout flow tests
│   │   └── login/              # Login tests
│   ├── fixtures/               # Test data (users.json)
│   ├── pages/                  # Page Object Models
│   │   ├── InventoryPage.ts
│   │   └── LoginPage.ts
│   ├── plugins/                # Cypress plugins
│   ├── screenshots/            # Test screenshots
│   ├── support/                # Test commands and setup
│   │   ├── commands.ts
│   │   └── e2e.ts
│   └── videos/                 # Test recordings
├── user_stories/               # User story documentation
│   ├── cart/
│   ├── checkout/
│   └── login/
├── .husky/                     # Git hooks
│   └── pre-push                # Runs Cypress tests before push
└── cypress.config.ts           # Cypress configuration
```

## Test User Accounts

The tests use test data from [`cypress/fixtures/users.json`](cypress/fixtures/users.json:1) which includes:

- `standard_user` - Standard login
- `locked_out_user` - Account locked after failed attempts
- `problem_user` - Known issues with the account
- `performance_glitch_user` - Slow response times
- `error_user` - Server error scenarios

## User Stories

Documentation for all user stories is available in the [`user_stories/`](user_stories/) directory:

- [Login Valid User](user_stories/login/US001-login-valid-standard-user.md)
- [Login Locked Out User](user_stories/login/US002-login-locked-out-user.md)
- [Login Problem User](user_stories/login/US003-login-problem-user.md)
- [Login Performance Glitch User](user_stories/login/US004-login-performance-glitch-user.md)
- [Login Error User](user_stories/login/US005-login-error-user.md)
- [Login Visual User](user_stories/login/US006-login-visual-user.md)
- [Add Item to Cart](user_stories/cart/US003-add-item-to-cart.md)
- [Checkout Flow](user_stories/checkout/US004-checkout-flow.md)

## Git Hooks

This project uses Husky for git hooks. Before every `git push`, the pre-push hook automatically runs Cypress tests to ensure all tests pass.

## Linting

ESLint is configured for this project with TypeScript and Cypress support:

```bash
pnpm exec eslint .
```

## License

ISC
