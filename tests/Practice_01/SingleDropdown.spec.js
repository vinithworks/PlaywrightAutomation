import {test, expect} from '@playwright/test';

test('Single Dropdown', async({page})=> {

    // Launch App
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    // Option 1 : Select By Visible Text (Label)
    await page.locator('//select[@id="dropdown"]').selectOption({label : 'Option 1'});

    // Option 2 : Select By Value
    await page.locator('//select[@id="dropdown"]').selectOption('2');
    await page.locator('//select[@id="dropdown"]').selectOption({value : '2'});

    // Option 3 : Select By Index
   await page.locator('//select[@id="dropdown"]').selectOption({index : 2});


})



