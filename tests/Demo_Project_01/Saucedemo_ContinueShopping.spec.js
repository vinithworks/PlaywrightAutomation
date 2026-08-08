import {test, expect} from '@playwright/test'

test('Verify Continue Shopping', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    expect(page).toHaveTitle('Swag Labs');

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('#add-to-cart-sauce-labs-bike-light').click();

    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();

    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();

    await page.locator('.shopping_cart_link').click();

    await page.locator('#continue-shopping').click();
    
    // Validation
    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})


