import {test, expect} from '@playwright/test';

test('Type Text', async({page})=> {

    // Launch URL
    await page.goto('https://www.saucedemo.com/');

    // Username
    await page.locator("//input[@id='login-button']").fill('standard_user');

    // Password
    await page.locator("//input[@id='password']").type('secret_sauce');

    // Login Button
    await page.locator("//input[@type='submit']").click();
})





