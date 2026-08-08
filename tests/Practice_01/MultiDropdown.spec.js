import {test, expect} from '@playwright/test';

test('Single Dropdown', async({page})=> {

    // Launch App
    await page.goto('https://testpages.eviltester.com/pages/forms/html-form/');

    // Option 1 : Select By Visible Text (Label)
    await page.locator("//select[@name='multipleselect[]']").selectOption([ 
        {label : 'Selection Item'},
        {label : 'Selection Item 4'}
     ]);

    // Option 2 : Select By Value
    await page.locator('//select[@id="dropdown"]').selectOption([
        'ms1',
        'ms2'
    ]);

    // Option 3 : Select By Index
   await page.locator('//select[@id="dropdown"]').selectOption([
    {index : 1},
    {index : 2}
   ]);
    
})

