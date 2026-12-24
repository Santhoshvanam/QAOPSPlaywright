
import { test, expect } from '@playwright/test';
import { POManager } from '../pageobjects/POManager';

// Read JSON test data
const data = require('../utils/placeordersingletestdata.json');

test(`Client App Login - ${data.productName}`, async ({ page }) => {

    // 1. Create POManager
    const poManager = new POManager(page);

    // 2. Login Page
    const loginPage = poManager.getLoginPage();

    await loginPage.goTo();
    await loginPage.ValidLogin(data.username, data.password);

    // 3. Dashboard Page
    const dashboardPage = poManager.getDashboardPage();

    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    // 4. Cart Page
    const cartPage = poManager.getCartPage();

    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    // 5. Orders Review Page
    const ordersReviewPage = poManager.getOrdersReviewPage();

    await ordersReviewPage.searchCountryAndSelect("ind", "India");

    const orderId = await ordersReviewPage.SubmitAndGetOrderId();

    console.log("Order ID:", orderId);

    // 6. Orders History Page
    await dashboardPage.navigateToOrders();

    const ordersHistoryPage = poManager.getOrdersHistoryPage();

    await ordersHistoryPage.searchOrderAndSelect(orderId);

    // 7. Verify Order
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

});
