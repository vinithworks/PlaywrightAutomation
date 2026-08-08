import {test, expect} from '@playwright/test';

test('File Upload', async({page})=> {

    // Launch URL
    await page.goto('https://the-internet.herokuapp.com/upload');

    // Upload File
    page.locator('#file-upload').setInputFiles([

        'testdata/Vinith_Resume.pdf',
        'testdata/Vinith1_Resume.pdf'
    ]);

    // Click Submit
    page.locator('#file-submit').click();

})












