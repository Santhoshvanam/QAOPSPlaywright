
// Class 89
import { test, expect } from '@playwright/test';
import { POManager } from '../pageobjects_ts/POManager';
import { customtest } from '../utils_ts/test-base';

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
    let orderId:any;
     orderId = await ordersReviewPage.SubmitAndGetOrderId();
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




































// import { test, expect } from '@playwright/test';
// import { POManager } from '../pageobjects_ts/POManager';

// test('@Web Client App login', async ({ page:any }) => {

//     // Create POManager
//     const poManager = new POManager(page);

//     // Test Data
//     const username = "vanamsanthosh15@gmail.com";
//     const password = "Test@123"
//     const productName = 'ZARA COAT 3';
//     const products = page.locator(".card-body");

//     // Login Page
//     const loginPage = poManager.getLoginPage();
//     await loginPage.goTo();
//     await loginPage.ValidLogin(username,password);

//     // Dashboard Page
//     const dashboardPage = poManager.getDashboardPage();
//     //await dashboardPage.searchProductAddCart(productName);
//     await dashboardPage.searchProductAddCart(productName);
//     await dashboardPage.navigateToCart();

//     // Cart Page
//     const cartPage = poManager.getCartPage();
//     await cartPage.VerifyProductIsDisplayed(productName);
//     await cartPage.Checkout();

//     // Orders Review Page
//     const ordersReviewPage = poManager.getOrdersReviewPage();
//     await ordersReviewPage.searchCountryAndSelect("ind","India");
//     const orderId = await ordersReviewPage.SubmitAndGetOrderId();
//     console.log(orderId);

//     // Orders History Page
//     await dashboardPage.navigateToOrders();
//     const ordersHistoryPage = poManager.getOrdersHistoryPage();
//     await ordersHistoryPage.searchOrderAndSelect(orderId);

//     // Assertion
//     expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

// });










// /**********************Way2*******************************************************
// // ==================================================
// // Class 88 - Page Object Model using POManager
// // ==================================================

// import { test, expect } from '@playwright/test';
// import { POManager } from '../pageobjects/POManager';

// test('Client App login', async ({ page }) => {

//     // ==============================================
//     // 1. Create POManager Object
//     // ==============================================

//     const poManager = new POManager(page);

//     // js file- Login js, DashboardPage


//     // ==============================================
//     // 2. Test Data
//     // ==============================================

//     const username = "vanamsanthosh15@gmail.com";
//     const password = "Test@123"
//     const productName = 'ZARA COAT 3';

//     const products = page.locator(".card-body");


//     // ==============================================
//     // 3. Login Page
//     // ==============================================

//     const loginPage = poManager.getLoginPage();

//     await loginPage.goTo();

//     await loginPage.ValidLogin(username,password);


//     // ==============================================
//     // 4. Dashboard Page
//     // ==============================================

//     const dashboardPage = poManager.getDashboardPage();

//     //await dashboardPage.searchProductAddCart(productName);

//     await dashboardPage.searchProductAddCart(productName);

//     await dashboardPage.navigateToCart();


//     // ==============================================
//     // 5. Cart Page
//     // ==============================================

//     const cartPage = poManager.getCartPage();

//     await cartPage.VerifyProductIsDisplayed(productName);

//     await cartPage.Checkout();


//     // ==============================================
//     // 6. Orders Review Page
//     // ==============================================

//     const ordersReviewPage = poManager.getOrdersReviewPage();

//     await ordersReviewPage.searchCountryAndSelect("ind","India");

//     const orderId = await ordersReviewPage.SubmitAndGetOrderId();

//     console.log(orderId);


//     // ==============================================
//     // 7. Navigate to Orders
//     // ==============================================

//     await dashboardPage.navigateToOrders();


//     // ==============================================
//     // 8. Orders History Page
//     // ==============================================

//     const ordersHistoryPage = poManager.getOrdersHistoryPage();

//     await ordersHistoryPage.searchOrderAndSelect(orderId);


//     // ==============================================
//     // 9. Final Assertion
//     // ==============================================

//     expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


// });


// **********************************************************************************************/












// /**********************WAY1 Original ONE from Tutor*********************************************
// // Class 88

// import { test, expect } from '@playwright/test';
// import { POManager } from '../pageobjects/POManager';


//  test('Client App login', async ({page})=>
//  {
//    const poManager = new POManager(page);
//     //js file- Login js, DashboardPage
//      const username = "vanamsanthosh15@gmail.com";
//      const password = "Test@123"
//      const productName = 'ZARA COAT 3';
//      const products = page.locator(".card-body");
//      const loginPage = poManager.getLoginPage();
//      await loginPage.goTo();
//      await loginPage.ValidLogin(username,password);
//      const dashboardPage = poManager.getDashboardPage();
//      //await dashboardPage.searchProductAddCart(productName);
//      await dashboardPage.searchProductAddCart(productName);
//      await dashboardPage.navigateToCart();

//     const cartPage = poManager.getCartPage();
//     await cartPage.VerifyProductIsDisplayed(productName);
//     await cartPage.Checkout();

//     const ordersReviewPage = poManager.getOrdersReviewPage();
//     await ordersReviewPage.searchCountryAndSelect("ind","India");
//     const orderId = await ordersReviewPage.SubmitAndGetOrderId();
//    console.log(orderId);
//    await dashboardPage.navigateToOrders();
//    const ordersHistoryPage = poManager.getOrdersHistoryPage();
//    await ordersHistoryPage.searchOrderAndSelect(orderId);
//    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


//  }); 
//  *****************************WAY1*/
