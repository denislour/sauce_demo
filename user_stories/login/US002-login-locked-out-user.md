# US002 - Login with Locked Out User

## Description

Locked out user should see an error message indicating the account is locked when attempting to login.

## Pre-conditions

- User has a locked account (username: `locked_out_user`, password: `secret_sauce`)
- User is on the login page (https://www.saucedemo.com/)

## Steps

1. Navigate to the login page at https://www.saucedemo.com/
2. Enter username: `locked_out_user`
3. Enter password: `secret_sauce`
4. Click the "Login" button

## Expected Results

- User remains on the login page
- Error message is displayed with text: "Sorry, this user has been locked out."
- Error message container has a close button (`.error-button`)
- User cannot proceed to the inventory page
