
// Class 89
import { test, expect } from '@playwright/test';
const {customtest} = require ('../utils/test-base');
import { POManager } from '../pageobjects/POManager';
//JSON  --> String --> JS Object
const dataset = JSON.parse(JSON.stringify(require("../utils/placeordertestdata.json")));


for (const data of dataset)
{
 test(`@Web Client App login - ${data.productName}`, async ({page})=>
 {
   const poManager = new POManager(page);
     const products = page.locator(".card-body");
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.ValidLogin(data.username,data.password);
     const dashboardPage = poManager.getDashboardPage();
  
     await dashboardPage.searchProductAddCart(data.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
 });

}
customtest('Client App login - Testing with Fixtures', async ({page,testDataForOrder})=>
 {
   const poManager = new POManager(page);
   
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.ValidLogin(testDataForOrder.username,testDataForOrder.password);
     const dashboardPage = poManager.getDashboardPage();
     //await dashboardPage.searchProductAddCart(productName);
     await dashboardPage.searchProductAddCart(testDataForOrder.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

 });

