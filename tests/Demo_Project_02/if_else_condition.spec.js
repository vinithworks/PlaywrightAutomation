import {test, expect} from '@playwright/test'

test('Verify if Condition', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    const addcart = await page.locator('.shopping_cart_link');

    if(addcart.isVisible())
    {
        console.log("Product is successfully added")
    }
    else
    {
        console.log("Add Cart is Empty")
    }

    expect(addcart).toHaveText('1');
    
})