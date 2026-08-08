import {test, expect} from '@playwright/test';

test('auto suggst dropdown', async({page})=> {

    // Launch URL
    await page.goto('https://www.google.com/');
    
    //Type
    await page.locator("//textarea[@id='APjFqb']").pressSequentially('Playwright');

    //Wait for full suggesstions loaded
    page.waitForSelector('lispan');
    //Store all suggesstions
    const suggesstions = page.locator('lispan').allTextContents();
    console.log(suggesstions);

    //Click required suggesstions
    page.getByText('playwright mcp server', {exact : true}).click();


})




