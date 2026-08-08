import {test, expect} from '@playwright/test'

const SauceLogin = require ('../Pages/saucedemopage.spec')

test('Verify Login page', async({page})=> {

    const login = new SauceLogin(page);

    await login.launchapplication();
    await login.logincredentials('standard_user', 'secret_sauce');
    await login.validation();
})