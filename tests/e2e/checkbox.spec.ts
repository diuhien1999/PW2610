import { test, expect } from '../../fixtures/heroku.fixture';

test('checkbox checked', async ({ checkboxPage }) => {
    await checkboxPage.open();
    await checkboxPage.checkBoth();

    await expect(checkboxPage.firstCheckbox).toBeChecked();
    await expect(checkboxPage.secondCheckbox).toBeChecked();
});

test('checkbox unchecked', async ({ checkboxPage }) => {
    await checkboxPage.open();
    await checkboxPage.uncheckBoth();

    await expect(checkboxPage.firstCheckbox).not.toBeChecked();
    await expect(checkboxPage.secondCheckbox).not.toBeChecked();
});

test('verify check success', async ({ checkboxPage }) => {
    await checkboxPage.open();
    await checkboxPage.checkBoth();

    await expect(checkboxPage.firstCheckbox).toBeChecked();
    await expect(checkboxPage.secondCheckbox).toBeChecked();
});