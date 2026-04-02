# US001 - Login with Valid Standard User

## Description

Standard user should be able to login successfully with valid username and password credentials.

## Pre-conditions

- User has a valid account (username: `standard_user`, password: `secret_sauce`)
- User is on the login page (https://www.saucedemo.com/)

## Steps

1. Navigate to the login page at https://www.saucedemo.com/
2. Enter username: `standard_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button

## Expected Results

- User is redirected to the inventory page
- The URL should be `https://www.saucedemo.com/inventory.html`
- The page title should be "Swag Labs"
- No error messages should be displayed
- Products should be visible on the inventory page
