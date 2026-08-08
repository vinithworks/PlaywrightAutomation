import {test, expect} from '@playwright/test';

test('Keyboard - Tab', async({page})=> {

    // Launch URL
    await page.goto('https://www.saucedemo.com/');

    // Escape Key
    await page.keyboard.press('Escape');

    // Type 
    await page.keyboard.type('Vinith');

    // Ctrl+A : Select All, Ctrl+C : Copy, Ctrl+V : Paste, Ctrl+X : Cut
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Control+V')
    await page.keyboard.press('Control+X')

    // down and Up
    await page.keyboard.down('Shift')
    await page.keyboard.press('KeyA')
    await page.keyboard.up('Shift')

})









