const { Given, When, Then } = require('@cucumber/cucumber');
const { POManager } = require('../../pageobjects/POManager');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions




  const products = this.page.locator(".card-body");
  const loginPage = this.poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.ValidLogin(username, password);

  //return 'pending';
});


When('Add {string} to cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardPage = this.poManager.getDashboardPage();
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();
  //return 'pending';
});

Then('Verify {string} is displayed in the cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  const cartPage = this.poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(productName);
  await cartPage.Checkout();
  //return 'pending';
});

When('Enter Valid details and place the order', async function () {
  // Write code here that turns the phrase above into concrete actions
  const ordersReviewPage = this.poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind", "India");
  this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log(this.orderId);
  //return 'pending';
});

Then('Verify order in present in the order history', async function () {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
  //return 'pending';
});



Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  //return 'pending';

  const userName = this.page.locator('#username');
  const signIn = this.page.locator('#signInBtn');
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());
  await userName.fill(username);
  // await page.locator('#username').fill("RahulShhhetty");
  await this.page.locator("[type='password']").fill(password);
  await signIn.click();
});


Then('Verify Error message is displayed', async function () {
  // Write code here that turns the phrase above into concrete actions
  //await page.locator('#signInBtn').click();
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});


// //await page.locator('#signInBtn').click();
// console.log (await page.locator("[style*='block']").textContent());
// await expect(page.locator("[style*='block']")).toContainText('Incorrect');