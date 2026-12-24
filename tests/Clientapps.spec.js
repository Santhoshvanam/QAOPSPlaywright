import { test,expect } from '@playwright/test';
//import { expect } from '../playwright.config';

test('Client App Login Test', async ({page})=>
{
const email= "vanamsanthosh15@gmail.com";
const productName = 'ZARA COAT 3'
const products = page.locator(".card-body");
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("vanamsanthosh15@gmail.com");
await page.locator("#userPassword").fill("Test@123");
await page.locator("[value='Login']").click();

// Class 20
//Option1: Get one by one Names:
//console.log (await page.locator(".card-body b").first().textContent());
//console.log (await page.locator(".card-body b").nth(1).textContent());
// Option2:Get All Names after network call is complete And waitForLoadState("networkidle") is flaky.
//await page.waitForLoadState("networkidle");
//**Waiting for load first element so that alltextcontents will catch all elements **/
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b ").allTextContents();
console.log(titles);

//Counting the Products with card-body selector - Class 30
const count = await products.count();

for (let i=0; i < count; i++)
{
if (await products.nth(i).locator("b").textContent() === productName)
{
    //Add product to cart && Using text locator
    await products.nth(i).locator("text =  Add To Cart").click();
    break;

}
}
await page.locator("[routerlink*= cart]").click();
// Waiting for First Element to load... Out of Six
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
}
//Class 34
// Parent Class to Child Class selectors
await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".btnn").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderid);

//tagname[attribute='value'] Example:label[routerlink*='myorders']  Class 36
await page.locator("label[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows = page.locator("tbody tr");
for(let i=0;i< await rows.count();i++)
{
const roworderid= await rows.nth(i).locator("th").textContent();
    if(orderid.includes(roworderid))
    {
        // Go to View Button and Click -- Tagname Selector
        await rows.nth(i).locator("button").first().click();
        break;
    }
}
const orderiddetailspage = await page.locator(".col-text").textContent();
expect(orderid.includes(orderiddetailspage)).toBeTruthy();
await page.pause();
});