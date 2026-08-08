import {test, expect} from '@playwright/test'

class SauceLogin {

    constructor(page) {

        this.page=page

        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginbutton = page.locator("#login-button");
    }

    async launchapplication() {

        await this.page.goto("https://www.saucedemo.com/");
    }

    async logincredentials(user, pass) {

        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginbutton.click();
    }

    async validation() {

        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    }
}

module.exports = SauceLogin;