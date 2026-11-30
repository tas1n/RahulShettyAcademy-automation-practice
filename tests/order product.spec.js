import {expect, test} from '@playwright/test';

test('Order a product', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client");
    
    const userEmail = "anshika@gmail.com";
    const email = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const signin = page.locator("#login");
    const products = page.locator(".card-body");
    const productName = 'ZARA COAT 3';

    await email.fill(userEmail);
    await password.fill("Iamking@000");
    await signin.click();
    await page.locator(".card-body b").first().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());
    
    const count = await products.count();
    for(let i=0; i<count; i++){
        if(await products.nth(i).locator(' b').textContent()===productName){
            //add to cart 
            await products.nth(i).locator("text= Add TO Cart").click();
            
            break;
        }
        
    }
    
    await page.locator('button[routerlink="/dashboard/cart"]').click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    //checkout
    await page.locator("text=CHeckout").click();
    await page.locator("[placeholder*='Country']").pressSequentially('ind',{delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionCount= await dropdown.locator("button").count();
    for(let i=0; i<optionCount; i++){
       const text = await dropdown.locator("button").nth(i).textContent();
        if(text===' India'){
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }
    
    await expect (page.locator(".user__name.mt-5 label")).toHaveText(userEmail);
    await page.getByText('Place Order').click();
//order checkout confirmation
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = (await page.locator("label.ng-star-inserted").textContent()).trim();
    console.log(orderId);

    //order history
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator('tbody').waitFor();
    const orderlist = page.locator('tbody tr');
    const orderCount = await orderlist.count();
    for(let i=0; i<orderCount; i++){
        const roworderId = (await orderlist.nth(i).locator('th').textContent()).trim();
        if(orderId.includes(roworderId)){
            await page.getByRole('button', { name: 'View' }).nth(i).click();
            break;
        }
    }
    const orderIddetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIddetails)).toBeTruthy();

})