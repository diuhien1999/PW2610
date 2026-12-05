import { test, expect } from '../../fixtures/heroku.fixture';

test('verify able to select date from datepicker', async ({ datePickerPage }) => {
    await datePickerPage.open();
    const formattedDate = await datePickerPage.selectDateSevenDaysFromToday();
    await expect(datePickerPage.trigger).toHaveText(formattedDate);
});