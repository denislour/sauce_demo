# US005 - Login with Error User

## Description

Error user logs in but may encounter error states during application use (e.g., error during checkout, cart operations, etc.).

## Pre-conditions

- User has an error account (username: `error_user`, password: `secret_sauce`)
- User is on the login page (https://www.saucedemo.com/)

## Steps

1. Navigate to the login page at https://www.saucedemo.com/
2. Enter username: `error_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button

## Expected Results

- User is redirected to the inventory page
- The URL should be `https://www.saucedemo.com/inventory.html`
- Login completes without error
- User may encounter error states during subsequent operations
- Products should be visible on the inventory page
