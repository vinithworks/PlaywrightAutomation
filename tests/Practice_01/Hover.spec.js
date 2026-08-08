import {test, expect} from '@playwright/test';

test('Hover', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator("a[href='https://testautomationpractice.blogspot.com/p/playwrightpractice.html']").hover();


})




