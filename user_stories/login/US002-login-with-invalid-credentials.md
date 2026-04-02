# US002 - Login with Invalid Credentials

## Description

User should see an error message when attempting to login with invalid credentials.

## Pre-conditions

- User is on the login page

## Steps

1. Navigate to the login page
2. Enter username: `invalid_user`
3. Enter password: `wrong_password`
4. Click the "Login" button

## Expected Results

- User remains on the login page
- Error message "Epic sadface: Username and password do not match any user in this service" is displayed
- The error message container is visible with a close button
