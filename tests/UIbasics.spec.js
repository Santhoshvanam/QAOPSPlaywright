import { test,expect } from '@playwright/test';
//import { expect } from '../playwright.config';

test('Browser Context Playwright test', async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();

const userName = page.locator('#username');
const signIn = page.locator('#signInBtn');
const cardTitles = page.locator(".card-body a");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await userName.fill("RahulShhhetty");
// await page.locator('#username').fill("RahulShhhetty");
await page.locator("[type='password']").fill("Learning@830$3mK2");
await signIn.click();
//await page.locator('#signInBtn').click();
console.log (await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
await userName.fill("");
await userName.fill("rahulshettyacademy");
await signIn.click();

//To Use this bottom lines Comment Option1 lines:
//console.log (await cardTitles.first().textContent());
//console.log (await cardTitles.nth(1).textContent());
// Output: LoginPage Practise | Rahul Shetty Academy Incorrect username/password. iphone X Samsung Note 8


//[class='card-body'] [class='card-title'] can be used of .card-body a
//.card-body a

//Use this bottom lines Option1:
const allTitles = await cardTitles.allTextContents();
console.log(allTitles);
//Output: LoginPage Practise | Rahul Shetty Academy Incorrect username/password. []
});



test('@Web UI Controls', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName = page.locator('#username');
await userName.fill("rahulshettyacademy");
await page.locator("[type='password']").fill("Learning@830$3mK2");
const signIn = page.locator('#signInBtn');
const dropdown = page.locator("select.form-control");
await dropdown.selectOption("Consultant");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();
//Assertion(verification):
console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();
await page.locator("#terms").click();
await page.locator("#terms").uncheck();
expect( await page.locator("#terms").isChecked()).toBeFalsy();
//expect(locator) → usually put await before expect.
//expect(value) → usually no await 

//Bliking Text -Video 24
const documentLink = page.locator("[href*='documents-request']");
await expect(documentLink).toHaveAttribute("class","blinkingText");
//await page.pause();
});

/// Child Windows -- Class 26
test('Child Windows', async({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator('#username');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const documentLink = page.locator("[href*='documents-request']");

//Parent Window → Child Window handling in Playwright Class 27
const [newPage]=  await Promise.all(
[
context.waitForEvent('page'),
documentLink.click(),
] )

//class="im-para red" --> two classes in the locator
const text = await newPage.locator(".red").textContent();
const arrayText = text.split("@")
const domain = arrayText[1].split(" ")[0]
//console.log(domain);
await page.locator("#username").fill(domain);
//await page.pause();
//console.log( await page.locator("#username").textContent());
console.log( await page.locator("#username").inputValue());
});

// test.only('Page Context Playwright test', async ({page})=>
// {
// // const context = await browser.newContext();
// // const page = await context.newPage();
// await page.goto("https://google.com");
// await expect(page).toHaveTitle("Google")
// });