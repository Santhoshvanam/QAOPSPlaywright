// Class 58 -- Parsing API response and passing token into the localstorage session
import { test,expect,request } from '@playwright/test';
const loginpayload = {userEmail: "vanamsanthosh15@gmail.com", userPassword: "Test@123"}
const orderpayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;
let orderid;

// Class 56 & 57 Playwright request method to make API calls and grab response
test.beforeAll( async()=>
{
const apiContext = await request.newContext();
const loginresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
    data:loginpayload
})
expect(loginresponse.ok()).toBeTruthy();
const loginreponsejson = await loginresponse.json();
token = loginreponsejson.token;
console.log(token);



//Create Order API to create order and bypass the flowin UI  59 & 60:
const orderresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
    data:orderpayload,
    headers: {
          'Authorization' : token,
          'content-type'  : 'application/json',
            },
})
const orderresponsejson = await orderresponse.json();
console.log(orderresponsejson);
orderid = orderresponsejson.orders[0];

});

test.beforeEach( async ()=>
{



} )

//////////////////////////////////////////////////////////////////////////////////////////////////////
test('Place the order', async ({page})=>
{
    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, token);
const email= "vanamsanthosh15@gmail.com";    
const productName = 'ZARA COAT 3';
const products = page.locator(".card-body");
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows = page.locator("tbody tr");
for(let i=0;i< await rows.count();i++)
{
const roworderid= await rows.nth(i).locator("th").textContent();
    if(orderid.includes(roworderid))
    {

        await rows.nth(i).locator("button").first().click();
        break;
    }
}
const orderiddetailspage = await page.locator(".col-text").textContent();
expect(orderid.includes(orderiddetailspage)).toBeTruthy();
});



