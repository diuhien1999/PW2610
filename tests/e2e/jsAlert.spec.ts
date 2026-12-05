import { test, expect } from '../../fixtures/heroku.fixture';

test('js alert', async ({ javaScriptAlertPage }) => {
    test.setTimeout(60_000);
    await javaScriptAlertPage.open();
    await javaScriptAlertPage.triggerAlert();
    await expect(javaScriptAlertPage.result).toContainText('You successfully clicked an alert');
});

test('js confirm => cancel', async ({ javaScriptAlertPage }) => {
    await javaScriptAlertPage.open();
    await javaScriptAlertPage.triggerConfirm('dismiss');
    await expect(javaScriptAlertPage.result).toContainText('You clicked: Cancel');
});

test('js confirm => OK', async ({ javaScriptAlertPage }) => {
    await javaScriptAlertPage.open();
    await javaScriptAlertPage.triggerConfirm('accept');
    await expect(javaScriptAlertPage.result).toContainText('You clicked: Ok');
});

test('js prompt', async ({ javaScriptAlertPage }) => {
    await javaScriptAlertPage.open();
    await javaScriptAlertPage.triggerPrompt('Hello World');
    await expect(javaScriptAlertPage.result).toContainText('You entered: Hello World');
});
