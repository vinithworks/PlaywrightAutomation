import {test, expect} from '@playwright/test'

test('Verify Complete Order', async({page})=>{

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

    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Vinith');

    await page.locator('#last-name').fill('Arunachalam');

    await page.locator('#postal-code').fill('641604');

    await page.locator('#continue').click();

    await page.locator('#finish').click();

    // Validation
    expect(page.locator('.complete-header')).toHaveText('Thank you for your order!')
    expect(page.locator('.complete-text'))
    .toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
    expect(page.locator('.btn btn_primary btn_small')).toBeVisible();
})


