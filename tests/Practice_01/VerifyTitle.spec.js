import {test, expect} from '@playwright/test';

test('Verify Title', async({page})=> {

    // Launch URL
    await page.goto('https://www.saucedemo.com/');

    // Option 1
    await expect(page).toHaveTitle('Swag Labs');

   // Option 2
    const verifytitle =  page.title();
    console.log(verifytitle);
    expect(verifytitle).toBe('Swag Labs');


})


