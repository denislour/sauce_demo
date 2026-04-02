# US004 - Checkout Flow

## Description

User should be able to complete the checkout process after adding items to cart.

## Pre-conditions

- User is logged in
- User has added at least one item to the cart
- User is on the cart page (URL: `https://www.saucedemo.com/cart.html`)

## Steps

1. On the cart page, click the "Checkout" button
2. Enter first name: "John"
3. Enter last name: "Doe"
4. Enter postal code: "12345"
5. Click the "Continue" button
6. Review order summary on checkout overview page
7. Click the "Finish" button

## Expected Results

- User is redirected to the checkout complete page
- The URL should be `https://www.saucedemo.com/checkout-complete.html`
- Success message "Thank you for your order!" is displayed
- The order is confirmed with a dispatch message
