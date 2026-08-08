import {test, expect} from '@playwright/test';

test('Radio Button', async({page})=> {

    // Launch URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Click Male Radio Button
    await page.locator("//input[@id='male']").check();

    // Verify
    expect(page.locator("//input[@id='male']")).toBeChecked();
})




