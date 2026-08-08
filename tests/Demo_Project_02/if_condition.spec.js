import {test, expect} from '@playwright/test'

test('Verify if Condition', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    const pagetitle = await page.locator(".title").textContent();

    if(pagetitle === 'Products')
    {
        console.log("Login Successful");
    }

    expect(page.locator(".title")).toHaveText('Products');
})