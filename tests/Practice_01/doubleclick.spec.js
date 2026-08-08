import {test, expect} from '@playwright/test';

test('double click', async({page})=> {

    // Launch URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Double Click
    await page.locator("button[ondblclick='myFunction1()']").dblclick();

})

