import { test, expect } from '../../fixtures/heroku.fixture';

test('right click context menu', async ({ contextMenuPage, page }) => {
    await contextMenuPage.open();
    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe('You selected a context menu');
        await dialog.dismiss();
    });
    await contextMenuPage.openContextMenu();
});
