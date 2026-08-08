import {test, expect} from '@playwright/test';

test('File Upload', async({page})=> {

    // Launch URL
    await page.goto('https://the-internet.herokuapp.com/upload');

    // Remove File
    page.locator('#file-upload').setInputFiles([]);

})












