import {test, expect} from '@playwright/test';

test('Frames', async({page})=> {

    // Launch URL
    await page.goto('https://ui.vision/demo/webtest/frames/');

    // Switch to frame
    const frame = page.frameLocator("frame[src='frame1.html']");

    frame.locator("input[name='mytext1']").fill('Vinith');
})



