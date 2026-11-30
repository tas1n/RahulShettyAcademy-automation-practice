import {test, expect} from '@playwright/test';

test("Register validation", async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client"); 

    const register = page.locator("a.btn1");
    const firstname = page.locator("#firstName");
    const lastname = page.locator("#lastName");
    const email = page.locator('#userEmail');
    const uniqueEmail = `humaira${Date.now()}@gmail.com`;
    const phone = page.locator("#userMobile");
    const dropdown = page.locator("select.custom-select.ng-untouched.ng-pristine.ng-valid");
    const gender = page.locator('input[formcontrolname="gender"]');
    const password = page.locator("#userPassword");
    const confirmpassword = page.locator("#confirmPassword");
    const confirmregister = page.locator("#login"); 
    const checkbox = page.locator('input[formcontrolname="required"]');
    

    await register.click();
    await firstname.fill('Humaira');
    await lastname.fill('Tasin');
    await email.fill(uniqueEmail);
    await phone.fill("9876543210");
    await dropdown.selectOption('Student');
    await gender.last().click();
    console.log(await gender.last().isChecked());
    await expect(gender.last()).toBeChecked();
    await password.fill('Iamking@000');
    await confirmpassword.fill('Iamking@000');
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await confirmregister.click();
    await page.locator("button.btn.btn-primary").click();
    //await page.pause();
})