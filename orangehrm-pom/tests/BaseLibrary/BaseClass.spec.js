import { expect } from "@playwright/test";

export class BaseClass {
    constructor(page) {
        this.page = page;
        this.expect = expect; 
    }

    async waitForSomeSeconds(seconds) {
        await this.page.waitForTimeout(seconds * 1000);
    }

    async launchbrowserandgotourl(url) {
        await this.page.goto(url);
    }

    async closebrowser() {
    }

}
