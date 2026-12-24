import {test} from '@playwright/test';


test ('Client App Test', async({browser})=> {

const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/");
await page.getByPlaceholder("email@example.com").fill("vanamsanthosh15@gmail.com");
await page.getByPlaceholder("enter your passsword").fill("Test@123");
await page.getByRole('button',{name:'Login'}).click();
await page.waitForLoadState("networkidle");
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b ").allTextContents();
await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole('button',{name:'Add To Cart'}).click();
});