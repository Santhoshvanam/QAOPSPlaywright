// Class 68
import {expect } from '@playwright/test';
import { customtest } from '../utils/fixtures';
const loginpayload = {userEmail: "vanamsanthosh15@gmail.com", userPassword: "Test@123"}
const orderpayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;


//////////////////////////////////////////////////////////////////////////////////////////////////////
customtest('Place the order', async ({page,createorder})=>
{
    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, createorder.token);
const products = page.locator(".card-body");
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows = page.locator("tbody tr");
await page.locator("tbody tr").filter({hasText:createorder.orderid}).getByRole("button",{name:"view"}).click();
const orderiddetailspage = await page.locator(".col-text").textContent();
expect(createorder.orderid.includes(orderiddetailspage)).toBeTruthy();
});



