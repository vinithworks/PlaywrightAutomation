import {test, expect} from '@playwright/test';

test('Launch URL', async({page})=> {

    // Sauce Demo Application Launch URL
    await page.goto("https://www.saucedemo.com/");

    // Wait for page to load completely
    await page.waitForLoadState('load');

})






















