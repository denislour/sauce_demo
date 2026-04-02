# US003 - Login with Problem User

## Description

Problem user logs in successfully but may encounter known issues with the application (e.g., incorrect images, problematic cart behavior, etc.).

## Pre-conditions

- User has a problem account (username: `problem_user`, password: `secret_sauce`)
- User is on the login page (https://www.saucedemo.com/)

## Steps

1. Navigate to the login page at https://www.saucedemo.com/
2. Enter username: `problem_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button

## Expected Results

- User is redirected to the inventory page
- The URL should be `https://www.saucedemo.com/inventory.html`
- Login completes without error
- Known issues may be present (e.g., incorrect product images, cart behavior issues)
- Products should be visible on the inventory page
