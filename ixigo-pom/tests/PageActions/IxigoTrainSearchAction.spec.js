import { IxigoTrainSearchPage } from '../PageObject/IxigoTrainSearchPageObject.spec.js';

export class IxigoTrainSearchAction extends IxigoTrainSearchPage {
    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */
    constructor(page, expect) {
        super(page, expect);
    }

    async openTrainsPage() {
        let lastError;
        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                await this.page.goto(this.url, { waitUntil: 'load', timeout: 45000 });
                await this.originInput.waitFor({ state: 'visible', timeout: 15000 });
                await this.page.waitForTimeout(800);
                return;
            } catch (err) {
                lastError = err;
                await this.page.waitForTimeout(1500);
            }
        }
        throw lastError;
    }

    async focusAndType(inputLocator, text) {
        for (let attempt = 1; attempt <= 2; attempt++) {
            await inputLocator.click();
            await this.page.waitForTimeout(300);
            await inputLocator.fill('');
            await inputLocator.pressSequentially(text, { delay: 70 });
            await this.page.waitForTimeout(1000);
            const popupCount = await this.suggestionPopup.count();
            if (popupCount > 0 || text === '') {
                return;
            }
            await this.page.waitForTimeout(800);
        }
    }

    async typeOrigin(text) {
        await this.focusAndType(this.originInput, text);
    }

    async typeDestination(text) {
        await this.focusAndType(this.destinationInput, text);
    }

    async selectOriginStation(typeText, optionText) {
        await this.typeOrigin(typeText);
        const option = this.suggestionItems.filter({ hasText: optionText }).first();
        await option.waitFor({ state: 'visible', timeout: 12000 });
        await option.click();
    }

    async selectDestinationStation(typeText, optionText) {
        await this.typeDestination(typeText);
        const option = this.suggestionItems.filter({ hasText: optionText }).first();
        await option.waitFor({ state: 'visible', timeout: 12000 });
        await option.click();
    }

    async clearOrigin() {
        await this.originInput.click();
        await this.originInput.fill('');
    }

    async clearDestination() {
        await this.destinationInput.click();
        await this.destinationInput.fill('');
    }

    async clickSwapStations() {
        await this.swapButton.waitFor({ state: 'visible', timeout: 10000 });
        await this.swapButton.click();
    }

    async clickSearch() {
        await this.searchButton.click();
    }

    async getOriginValue() {
        return await this.originInput.inputValue();
    }

    async getDestinationValue() {
        return await this.destinationInput.inputValue();
    }
}
