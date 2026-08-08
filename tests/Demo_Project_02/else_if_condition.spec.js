import {test, expect} from '@playwright/test'

test('Verify if Condition', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('#add-to-cart-sauce-labs-bike-light').click();

    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();

    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();

    const addcart = await page.locator('.shopping_cart_link').textContent();

    if(addcart === '1')
    {
        console.log("One Product is Added");
    }
    else if (addcart === '2')
    {
        console.log("Two Products is Added");
    }
    else
    {
        console.log("More than Two Products");
    }
    
    
})