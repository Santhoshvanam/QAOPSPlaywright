
// Class 52  - Hide Concept
import { test,expect} from '@playwright/test';

test.describe.configure({mode:'serial'});
test('Popup Validations',async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("https://google.com/");
    // await page.goBack();
    // await page.goForward()
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    
    // Class 53 -- Popup and Hover 
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    //await page.pause();
    await page.locator("#mousehover").hover();

    // Class 54 - iframe Concept
   // Frame id first and Frame name locator second
    const framespage = page.frameLocator("#courses-iframe");
    await framespage.locator("li a[href*='lifetime-access']:visible").click();
   const textcheck = await framespage.locator(".text h2").textContent();
   console.log(textcheck.split(" ")[1]);
});

/*
--------------------------------------------------------------------------------------------
Screenshot test Class 73
*/
test("Screenshot Test", async({page})=>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
 //await page.goto("https://google.com/");
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#displayed-text").screenshot({path: 'Partial-Screenshot.png'});
    // await page.goBack();
    // await page.goForward()
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'});    
    await expect(page.locator("#displayed-text")).toBeHidden();

});
////////////////////////////////////////////////////////////////////////////////////////////////////////

// Class 74 Visual Testing 
test('Visual Testing', async({page})=>
{
 await page.goto("https://todomvc.com/examples/react/dist/");
expect(await page.screenshot()).toMatchSnapshot('landing.png');
});