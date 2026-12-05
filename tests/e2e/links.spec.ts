import { test, expect } from '../../fixtures/heroku.fixture';

test('verify hyperlink success', async ({ statusCodesPage, page }) => {
    test.setTimeout(60_000);
    await statusCodesPage.open();

    await statusCodesPage.openStatusCode('200');
    await expect(page).toHaveURL(/\/status_codes\/200$/);

    await statusCodesPage.goBack();
    await statusCodesPage.openStatusCode('301');
    await expect(page).toHaveURL(/\/status_codes\/301$/);
    await statusCodesPage.clickGoHere();

    await statusCodesPage.openStatusCode('404');
    await expect(page).toHaveURL(/\/status_codes\/404$/);
    await statusCodesPage.clickGoHere();

    await statusCodesPage.openStatusCode('500');
    await expect(page).toHaveURL(/\/status_codes\/500$/);
    await statusCodesPage.clickGoHere();
});
