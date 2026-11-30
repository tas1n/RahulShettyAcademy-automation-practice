//const {test, expect} = require('@playwright/test');
import { test } from '@playwright/test';

test('Login validation', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client")

    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const signin = page.locator("#login");

    await email.fill("anshika@gmail.com");
    await password.fill("Iamking@000");
    await signin.click();
    await page.locator(".card-body b").first().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());
    //await page.pause();
})
test("Child window test", async({page})=>{
    
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).fill('anshika@gmail.com');
  await page.getByRole('textbox', { name: 'enter your passsword' }).click();
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Iamking@000');
  await page.getByRole('button', { name: 'Login' }).click();
 const documentlink = page.waitForEvent('popup');
  await page.getByRole('link', { name: '🎯 I\'ll help you prepare for your next QA job — Explore the QA Career Accelerator.' }).click();
  const page1 = await documentlink;
  await page1.waitForLoadState();

})    
