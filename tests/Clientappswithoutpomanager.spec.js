
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pageobjects/LoginPage';
import { DashboardPage } from '../pageobjects/DashboardPage';
import { CartPage } from '../pageobjects/CartPage';
import { OrdersReviewPage } from '../pageobjects/OrdersReviewPage';
import { OrdersHistoryPage } from '../pageobjects/OrdersHistoryPage';

test('Client App login', async ({ page }) => {

    const username = "vanamsanthosh15@gmail.com";
    const password = "Test@123";
    const productName = 'ZARA COAT 3';

    // Create Page Objects directly
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const cartPage = new CartPage(page);
    const ordersReviewPage = new OrdersReviewPage(page);
    const ordersHistoryPage = new OrdersHistoryPage(page);

    // Login
    await loginPage.goTo();
    await loginPage.ValidLogin(username, password);

    // Search product and add to cart
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();

    // Verify cart and checkout
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();

    // Select country and place order
    await ordersReviewPage.searchCountryAndSelect("ind", "India");

    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);

    // Navigate to order history
    await dashboardPage.navigateToOrders();

    // Verify order
    await ordersHistoryPage.searchOrderAndSelect(orderId);

    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

});