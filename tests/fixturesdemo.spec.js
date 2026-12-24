//Storage State  -
// Script Injection
// Custom fixtures --Class 64 & 65
import { customtest } from '../utils/fixtures.js';
import { expect } from '@playwright/test';

customtest ("Fixtures demo", async({authenticatedpage,createorder,testdatafororder})=>
{
//authenticatedpage.goto("https://rahulshettyacademy.com/client");
await authenticatedpage.locator("button[routerlink*='myorders']").click();
await authenticatedpage.locator("tbody").waitFor();
await expect(authenticatedpage.getByText(createorder.orderid)).toBeVisible();
console.log(testdatafororder.productName)
});