


import { test,expect} from '@playwright/test';
test('Angularpractice Label Test', async ({page})=>
{
// Class 38    
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click();
await page.getByLabel("Employed").check();
// For Typing getlabel will not work(Inconsistant behaviour)
await page.getByLabel("Gender").selectOption("Female");
// To Run ---> npx playwright test --ui. It will open Terminal like UI TestRunner.

// Class 39:
await page.getByPlaceholder("Password").fill("ABC");
await page.getByRole("button", {name:'Submit'}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

//5 seconds default timeout for expect assertion
//toBeVisible({timeout:10_000})----> Step Level
// Update timeout valur in playwright.config.js     -->Global Level
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10000});

//Class 41
await page.getByRole("link",{name:"Shop"}).click();
await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button",{name:'Add'}).click();

});




// Class 42
test ('Step Level Timeout Test', async ({page})=>
{   
 const slowexpect = expect.configure({timeout:10000});   
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click();
await page.getByLabel("Employed").check();
// For Typing getlabel will not work(Inconsistant behaviour)
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("ABC");
await page.getByRole("button", {name:'Submit'}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
await slowexpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
await page.getByRole("link",{name:"Shopp"}).click();
await slowexpect(page.locator(".my-4").first()).toHaveText("Shop Nam");
//console.log(await page.locator(".my-4").first().textContent());
await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button",{name:'Add'}).click();
});


/*GetbyLabel --Class 45
Label text → getByLabel(), and for → id (same value).
<label for="exampleInputPassword1">Password</label>
<input
  id="exampleInputPassword1"
  type="password"
  placeholder="Password">

(OR)
<label>
    Password
    <input type="password">
</label>
*/


/*
NOTES:
npx playwright test --ui
npx playwright test --debug with this we can generate locator --- Class 48
npx playwright codegen https://rahulshettyacademy.com/angularpractice/   --> Record and Play Script --Class 49


For Screenshots and Traces - Need this in Playwright.config.js
 screenshot: 'on',
      trace: 'on'

after running script for results. Open Playwright Report
Right click on index.html
Download traces for error and upload in https://trace.playwright.dev/


To get Traces only for failure then add 
 trace: 'retain-on-failure'  
*/