const { test, expect } = require('@playwright/test');
const { IxigoTrainSearchAction } = require('../PageActions/IxigoTrainSearchAction.spec.js');

test.use({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    viewport: { width: 1366, height: 768 },
});

test.describe('TC_TrainSearch_01 - Search trains by From and To station', () => {

    test.beforeEach(async ({}, testInfo) => {
        testInfo.setTimeout(60000);
    });

    test('TC_01: Verify user can search trains with valid From and To stations', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.selectOriginStation('Pune', 'Pune Jn (PUNE)');
        await trainSearch.selectDestinationStation('MMCT', 'Mumbai Central (MMCT)');
        await trainSearch.clickSearch();

        await expect(page).toHaveURL(/\/trains\/search-pwa\/from\/PUNE\/to\/MMCT\//, { timeout: 20000 });
    });

    test('TC_02: Verify search form shows all fields and the Search button', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();

        await expect(trainSearch.originInput).toBeVisible();
        await expect(trainSearch.destinationInput).toBeVisible();
        await expect(trainSearch.departureDateField).toBeVisible();
        await expect(trainSearch.searchButton).toBeVisible();
        await expect(trainSearch.searchButton).toHaveText('Search');
    });

    test('TC_03: Verify station suggestions appear when user types part of station name', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.typeOrigin('Pun');

        const puneSuggestion = trainSearch.suggestionItems.filter({ hasText: 'Pune Jn (PUNE)' }).first();
        await expect(puneSuggestion).toBeVisible({ timeout: 10000 });
    });

    test('TC_04: Verify user can find a station by its station code', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.typeOrigin('NDLS');

        const ndlsSuggestion = trainSearch.suggestionItems.filter({ hasText: 'New Delhi (NDLS)' }).first();
        await expect(ndlsSuggestion).toBeVisible({ timeout: 10000 });
    });

    test('TC_05: Verify swap button exchanges From and To stations', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.selectOriginStation('Delhi', 'Delhi - All stations(NDLS)');
        await trainSearch.selectDestinationStation('MMCT', 'Mumbai Central (MMCT)');

        const beforeOrigin = await trainSearch.getOriginValue();
        const beforeDest = await trainSearch.getDestinationValue();
        expect(beforeOrigin).toContain('NDLS');
        expect(beforeDest).toContain('MMCT');

        await trainSearch.clickSwapStations();

        const afterOrigin = await trainSearch.getOriginValue();
        const afterDest = await trainSearch.getDestinationValue();
        expect(afterOrigin).toContain('MMCT');
        expect(afterDest).toContain('NDLS');
    });

    test('TC_06: Verify "All stations" option searches trains from all stations of a city', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.selectOriginStation('Delhi', 'Delhi - All stations(NDLS)');
        await trainSearch.selectDestinationStation('MMCT', 'Mumbai Central (MMCT)');
        await trainSearch.clickSearch();

        await expect(page).toHaveURL(/\/trains\/search-pwa\/from\/NDLS\/to\/MMCT\//, { timeout: 20000 });
    });

    test('TC_08: Verify station search is not case sensitive', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.typeOrigin('pUnE');

        const puneSuggestion = trainSearch.suggestionItems.filter({ hasText: 'Pune Jn (PUNE)' }).first();
        await expect(puneSuggestion).toBeVisible({ timeout: 10000 });
    });

    test('TC_09: Verify search is not allowed when From and To are both empty', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.clearOrigin();
        await trainSearch.clearDestination();
        await trainSearch.clickSearch();

        await expect(trainSearch.originEmptyError).toBeVisible({ timeout: 10000 });
        await expect(page).toHaveURL('https://www.ixigo.com/trains');
    });

    test('TC_10: Verify search is not allowed when From is empty', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.clearOrigin();
        await trainSearch.selectDestinationStation('MMCT', 'Mumbai Central (MMCT)');
        await trainSearch.clickSearch();

        await expect(trainSearch.originEmptyError).toBeVisible({ timeout: 10000 });
        await expect(page).toHaveURL('https://www.ixigo.com/trains');
    });

    test('TC_11: Verify search is not allowed when To is empty', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.selectOriginStation('Pune', 'Pune Jn (PUNE)');
        await trainSearch.clearDestination();
        await trainSearch.clickSearch();

        await expect(trainSearch.destinationEmptyError).toBeVisible({ timeout: 10000 });
        await expect(page).toHaveURL('https://www.ixigo.com/trains');
    });

    test('TC_12: Verify search is not allowed when From and To are the same station', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.selectOriginStation('Pune', 'Pune Jn (PUNE)');
        await trainSearch.selectDestinationStation('Pune', 'Pune Jn (PUNE)');
        await trainSearch.clickSearch();

        await expect(trainSearch.sameStationError).toBeVisible({ timeout: 10000 });
        await expect(page).toHaveURL('https://www.ixigo.com/trains');
    });

    test('TC_13: Verify wrong station name is not accepted', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.typeOrigin('Xyzqw');
        await trainSearch.waitForSomeSeconds(1.5);

        const wrongMatch = trainSearch.suggestionItems.filter({ hasText: /Xyzqw/i });
        await expect(wrongMatch).toHaveCount(0);
        await trainSearch.clickSearch();
        await expect(page).toHaveURL('https://www.ixigo.com/trains');
    });

    test('TC_14: Verify special characters in station field are handled safely', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        await trainSearch.openTrainsPage();
        await trainSearch.typeOrigin('@#$%^&');
        await trainSearch.waitForSomeSeconds(1.5);

        const specialMatch = trainSearch.suggestionItems.filter({ hasText: /@#\$%\^&/ });
        await expect(specialMatch).toHaveCount(0);
        await expect(trainSearch.searchButton).toBeEnabled();
        await expect(page).toHaveURL('https://www.ixigo.com/trains');
    });

    test('TC_15: Verify script text in station field is not executed (XSS safety)', async ({ page }) => {
        const trainSearch = new IxigoTrainSearchAction(page, expect);
        let dialogTriggered = false;
        page.on('dialog', async (dialog) => {
            dialogTriggered = true;
            await dialog.dismiss();
        });

        await trainSearch.openTrainsPage();
        await trainSearch.typeOrigin('<script>alert(1)</script>');
        await trainSearch.waitForSomeSeconds(1.5);

        expect(dialogTriggered).toBe(false);
        expect(await trainSearch.getOriginValue()).toBe('<script>alert(1)</script>');
        await expect(trainSearch.searchButton).toBeEnabled();
    });
});
