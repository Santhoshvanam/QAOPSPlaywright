import { test as base, expect,request } from '@playwright/test';
const loginpayload = {userEmail: "vanamsanthosh15@gmail.com", userPassword: "Test@123"}
const orderpayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

export const customtest = base.extend({
authenticatedpage: async({browser}, use)=> {
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("vanamsanthosh15@gmail.com");
await page.locator("#userPassword").fill("Test@123");
await page.locator("[value='Login']").click();
await page.waitForLoadState("networkidle");
await use(page);
//tear down
await context.close();
   },

createorder: async({},use)=>
{
const apiContext = await request.newContext();
const loginresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
    data:loginpayload
})
expect(loginresponse.ok()).toBeTruthy();
const loginreponsejson = await loginresponse.json();
const token = loginreponsejson.token;
console.log(token);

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
const orderid = orderresponsejson.orders[0];
await use({token,orderid});
// tear down
// close db connection or closing files or del data 
await apiContext.dispose();
},

testdatafororder: {

    productName : "ADIDAS ORIGINAL",
    userEmail: 'vanamsanthosh15@gmail.com',
    userPassword: 'Test@123'
}

});