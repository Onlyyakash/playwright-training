import { BaseClass } from '../BaseLibrary/BaseClass.spec.js';

export class IxigoTrainSearchPage extends BaseClass {
    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */
    constructor(page, expect) {
        super(page, expect);
        this.url = 'https://www.ixigo.com/trains';

        // Search widget containers and inputs
        this.originContainer = this.page.locator('div[data-testid="search-form-origin"]');
        this.destinationContainer = this.page.locator('div[data-testid="search-form-destination"]');
        this.originInput = this.originContainer.locator('input[data-testid="autocompleter-input"]');
        this.destinationInput = this.destinationContainer.locator('input[data-testid="autocompleter-input"]');

        // Labels, calendar, swap, and search button
        this.fromLabel = this.originContainer.locator('label');
        this.toLabel = this.destinationContainer.locator('label');
        this.departureDateField = this.page.locator('div[data-testid="search-form-calendar"]');
        this.swapButton = this.page.locator('[data-testid="SwapIcon"]');
        this.searchButton = this.page.locator('button[data-testid="book-train-tickets"]');

        // Autocomplete dropdown items & popup container
        this.suggestionItems = this.page.locator('div[role="listitem"]');
        this.suggestionPopup = this.page.locator('div.absolute.z-20');

        // Validation messages
        this.originEmptyError = this.page.getByText('Please enter origin station!');
        this.destinationEmptyError = this.page.getByText('Please enter destination station!');
        this.sameStationError = this.page.getByText('Source and destination cannot be the same');
    }
}
