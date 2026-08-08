import {test, expect} from '@playwright/test';

test('Verify URL', async({page})=> {

    // Launch URL
    await page.goto('https://www.saucedemo.com/');

    // Option 1
    expect(page).toHaveURL('https://www.saucedemo.com/');

    // Option 2
    const verifyurl = page.url();
    console.log(verifyurl);
    expect(verifyurl).toBe('https://www.saucedemo.com/');

})





