
// Class 46 
import { test,expect } from '@playwright/test';
test('@Web Client app other way Test', async ({page})=>
{
const email= "vanamsanthosh15@gmail.com";
const productName = 'ZARA COAT 3'
const products = page.locator(".card-body");
await page.goto("https://rahulshettyacademy.com/client");
await page.getByPlaceholder("email@example.com").fill("vanamsanthosh15@gmail.com");
await page.getByPlaceholder("enter your passsword").fill("Test@123");
await page.getByRole('button',{name :'Login'}).click();
await page.waitForLoadState("networkidle");


//**Waiting for load first element so that alltextcontents will catch all elements **/
await page.locator(".card-body b").first().waitFor();
//const titles = await page.locator(".card-body b ").allTextContents();

await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole('button', {name:' Add To Cart'}).click();
await page.getByRole("listitem").getByRole('button',{name :'Cart'}).click();
await page.locator("div li").first().waitFor();
await expect(page.getByText("ZARA COAT 3")).toBeVisible();
await page.getByRole('button',({name :'Checkout'})).click();
await page.getByPlaceholder("Select Country").pressSequentially("ind");
//await page.locator(".ta-results button").filter({hasText:"India"}).click();
await page.getByRole('button',({name:'India'})).nth(1).click();
await page.getByText("PLACE ORDER ").click();
await expect(page.getByText("Thankyou for the order.")).toBeVisible();


});