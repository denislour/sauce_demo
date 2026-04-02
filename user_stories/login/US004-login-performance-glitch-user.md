# US004 - Login with Performance Glitch User

## Description

Performance glitch user experiences slow loading times during the login process and while interacting with the application.

## Pre-conditions

- User has a performance glitch account (username: `performance_glitch_user`, password: `secret_sauce`)
- User is on the login page (https://www.saucedemo.com/)

## Steps

1. Navigate to the login page at https://www.saucedemo.com/
2. Enter username: `performance_glitch_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button
5. Wait for the inventory page to load

## Expected Results

- User is redirected to the inventory page after login
- The URL should be `https://www.saucedemo.com/inventory.html`
- Login completes despite slower performance
- Products should be visible on the inventory page
- Page loading times may be longer than usual
