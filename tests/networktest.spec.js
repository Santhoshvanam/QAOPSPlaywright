//Class 69 explanation and 70 writing Network intercept code in Class 70
//Network Interception (API Response Interception) in Playwright.
import { customtest } from '../utils/fixtures';
  const fakepayloadorders = {"data":[],"message":"No Orders"};

customtest("Network Response Intercept", async({authenticatedpage })=>
{
await authenticatedpage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {
     const response = await route.fetch();
     await route.fulfill({response,json : fakepayloadorders});
    }
);
await authenticatedpage.locator("button[routerlink*='myorders']").click();
await authenticatedpage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
console.log(await authenticatedpage.locator(".mt-4").textContent());

// Browser Send request -> API gives response ->{}--> Response renders in  browser


})