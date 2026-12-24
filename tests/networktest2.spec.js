//Class 71

import { test,expect } from '@playwright/test';
test('Security Test request intercept', async ({page})=>
{   
 // Browser Send request ->{} -> API gives response --> Response renders on browser    
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("vanamsanthosh15@gmail.com");
await page.locator("#userPassword").fill("Test@123");
await page.locator("[value='Login']").click();
await page.waitForLoadState("networkidle");  
await page.locator(".card-body b").first().waitFor();
await page.locator("button[routerlink*='myorders']").click();
//await page.getByRole('button', { name: 'ORDERS' }).click();

   await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b1aaebff1e24e33a3f1b2b7"}));
await page.locator("button:has-text('view')").first().click();
await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
});