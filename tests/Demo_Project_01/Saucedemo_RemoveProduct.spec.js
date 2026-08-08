import {test, expect} from '@playwright/test'

test('Verify Add Product To Cart', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    expect(page).toHaveTitle('Swag Labs');

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    // Validation
    expect(page.locator('#remove-sauce-labs-backpack')).toHaveText('Remove');
    expect(page.locator('.shopping_cart_link')).toHaveText('1');

    await page.locator('#remove-sauce-labs-backpack').click();

    // Validation
    expect(page.locator('#add-to-cart-sauce-labs-backpack')).toHaveText('#add-to-cart-sauce-labs-backpack');
    expect(page.locator('.shopping_cart_link')).toHaveText('0');

})

