import { test, expect } from '../../fixtures/heroku.fixture';

test('drag and drop', async ({ dragDropPage }) => {
    await dragDropPage.open();
    await expect(dragDropPage.columnA).toHaveText('A');
    await dragDropPage.dragColumnAToColumnB();
    await expect(dragDropPage.columnA).toHaveText('B');
});
