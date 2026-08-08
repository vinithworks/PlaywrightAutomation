import {test, expect} from '@playwright/test';

test('Keyboard - Enter', async({page})=> {

    // Launch URL
    await page.goto('https://www.saucedemo.com/');

    // Username
    await page.locator("//input[@id='login-button']").fill('standard_user');

    // Password
    await page.locator("//input[@id='password']").type('secret_sauce');

    // After Enter Password Click Enter Button
    await page.locator("//input[@id='password']").press('Enter');

    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
})









