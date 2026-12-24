//Class 62  How to save session storage:
//
import { test,expect } from '@playwright/test';
let webcontext;
test.beforeAll(async({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("vanamsanthosh15@gmail.com");
await page.locator("#userPassword").fill("Test@123");
await page.locator("[value='Login']").click();
await page.waitForLoadState("networkidle");
await context.storageState({path: 'state.json'});
webcontext = await browser.newContext({storageState: 'state.json'});

})

test('Test1', async ({})=>
{
const productName = 'ZARA COAT 3';
const page = await webcontext.newPage();
await page.goto("https://rahulshettyacademy.com/client");
const products = page.locator(".card-body");
const count = await products.count();
for (let i=0; i < count; i++)
{
if (await products.nth(i).locator("b").textContent() === productName)
{
    await products.nth(i).locator("text =  Add To Cart").click();
    break;
}
}
await page.locator("[routerlink*= cart]").click();
await page.locator("div li").first().waitFor();
const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
await page.locator("button[type=button]").last().click();
await page.locator("[class='input txt']").first().fill("953");
await page.locator("[class='input txt']").last().fill("Santhosh");
await page.locator("[placeholder*='Country']").pressSequentially("ind");
const dropdown = page.locator(".ta-results");
await dropdown.waitFor();
const optionscount = await dropdown.locator("button").count();
for (let i=0; i<optionscount;i++)
{
   const text = await dropdown.locator("button").nth(i).textContent();
    if(text === " India")
    {
        await dropdown.locator("button").nth(i).click();
        break;
    }
}});

test('Test2', async ({})=>
{
const email= "";
const productName = 'ZARA COAT 3';
const page = await webcontext.newPage();
await page.goto("https://rahulshettyacademy.com/client");
const products = page.locator(".card-body");
const titles = await page.locator(".card-body b ").allTextContents();
console.log(titles);
}
);