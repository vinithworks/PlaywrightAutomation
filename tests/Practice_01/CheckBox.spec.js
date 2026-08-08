import {test, expect} from '@playwright/test';

test('Radio Button', async({page})=> {

    // Launch URL
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Click sunday and thursday check box
    await page.locator("//input[@id='sunday']").check();
    await page.locator("//input[@id='thursday']").check();

    // Verify
    expect(page.locator("//input[@id='sunday']")).toBeChecked();
    expect(page.locator("//input[@id='thursday']")).toBeChecked();

    // UnClick sunday and thursday check box
    await page.locator("//input[@id='sunday']").uncheckcheck();
    await page.locator("//input[@id='thursday']").uncheckcheck();

    // Verify
    expect(page.locator("//input[@id='sunday']")).toBeChecked();
    expect(page.locator("//input[@id='thursday']")).toBeChecked();
})




