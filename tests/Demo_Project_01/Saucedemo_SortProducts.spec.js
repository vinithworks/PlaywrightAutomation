import {test, expect} from '@playwright/test'

test('Verify Add Product To Cart', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    expect(page.locator('/html/body/div/div/div/div[2]/div/div/div/div[1]/div[2]/div[1]/a/div'))
    .toHaveText('Sauce Labs Backpack');

    await page.locator('.product_sort_container').selectOption('Price (low to high)');

    // Validation
    expect(page.locator('/html/body/div/div/div/div[2]/div/div/div/div[1]/div[2]/div[1]/a/div'))
    .toHaveText('Sauce Labs Onesie')

})

