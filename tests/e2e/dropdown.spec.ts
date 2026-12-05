import { test, expect } from '../../fixtures/heroku.fixture';

test('dropdown option selected', async ({ dropdownPage }) => {
    await dropdownPage.open();
    await dropdownPage.chooseOption('1');
    await expect(dropdownPage.dropdown).toHaveValue('1');
});
