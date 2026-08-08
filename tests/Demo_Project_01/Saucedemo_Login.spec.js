import {test, expect} from '@playwright/test'

test('Verify Login - Valid Username and Valid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Validation
    expect(page.locator("//span[@class='title']")).toBeVisible();
    expect(page.locator(".title")).toHaveText('Products');
})

test('Verify Login - InValid Username and Valid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_users');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    // Validation
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toBeVisible();
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toHaveText
    ('Epic sadface: Username and password do not match any user in this service');
})

test('Verify Login - Valid Username and InValid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauces');

    await page.locator('#login-button').click();

    // Validation
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toBeVisible();
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toHaveText
    ('Epic sadface: Username and password do not match any user in this service');
})

test('Verify Login - InValid Username and InValid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_users');

    await page.locator('#password').fill('secret_sauces');

    await page.locator('#login-button').click();

    // Validation
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toBeVisible();
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toHaveText
    ('Epic sadface: Username and password do not match any user in this service');
})

test('Verify Login - Empty Username and Empty Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    // Leave Username Field

    // Leave Password Field

    await page.locator('#login-button').click();

    // Validation
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toBeVisible();
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toHaveText
    ('Epic sadface: Username is required');
})

test('Verify Login - Empty Username and Valid Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    // Leave Username Field

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    // Validation
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toBeVisible();
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toHaveText
    ('Epic sadface: Username is required');
})

test('Verify Login - Valid Username and Empty Password', async({page})=>{

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name').fill('standard_users');

    // Leave Password Field

    await page.locator('#login-button').click();

    // Validation
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toBeVisible();
    expect(page.locator("/html/body/div/div/div[2]/div[1]/div/div/form/div[3]/h3")).toHaveText
    ('Epic sadface: Password is required');
})