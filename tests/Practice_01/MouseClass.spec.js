import {test, expect} from '@playwright/test';

test('Mouse Class', async ({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Moves the mouse pointer
    await page.mouse.move(100, 200);

    // Press the mouse button
    await page.mouse.down();

    // Relese the mouse button
    await page.mouse.up();
})






