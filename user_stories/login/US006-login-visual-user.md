# US006 - Login with Visual User

## Description

Visual user is used for visual regression testing to detect UI differences that may not be caught by functional tests.

## Pre-conditions

- User has a visual account (username: `visual_user`, password: `secret_sauce`)
- User is on the login page (https://www.saucedemo.com/)

## Steps

1. Navigate to the login page at https://www.saucedemo.com/
2. Enter username: `visual_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button
5. Capture screenshot for visual comparison (if using visual testing tools)

## Expected Results

- User is redirected to the inventory page
- The URL should be `https://www.saucedemo.com/inventory.html`
- Login completes successfully
- Products should be visible on the inventory page
- UI elements should render correctly for screenshot comparison
