import {test, expect} from '@playwright/test';

test('Frames', async({page})=> {

    // Launch URL
    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frameelement = page.locator("frame[src='frame1.html']");
    const frame = await frameelement.contentFrame();

    frame.locator("input[name='mytext1']").fill('Vinith');
})





