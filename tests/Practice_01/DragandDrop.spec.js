import {test, expect} from '@playwright/test';

test('Drag and Drop', async ({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.locator("div[id='draggable']").dragTo(page.locator("div[id='droppable']"));

})



