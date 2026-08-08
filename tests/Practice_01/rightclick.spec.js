import {test, expect} from '@playwright/test';

test('right click', async({page})=> {

    // Launch URL
    await page.goto('https://demoqa.com/buttons');

    // Double Click
    await page.locator("#rightClickBtn").click({button : 'right'});

})


