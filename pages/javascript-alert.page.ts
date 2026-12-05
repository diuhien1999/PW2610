import { Locator, Page } from '@playwright/test';

export class JavaScriptAlertPage {
    readonly result: Locator;

    constructor(private page: Page) {
        this.result = page.getByText(/You successfully clicked an alert|You clicked:|You entered:/);
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/javascript_alerts', { waitUntil: 'commit', timeout: 60_000 });
    }

    async triggerAlert(): Promise<void> {
        this.page.once('dialog', async dialog => {
            if (dialog.message() !== 'I am a JS Alert') {
                throw new Error(`Unexpected dialog: ${dialog.message()}`);
            }
            await dialog.accept();
        });
        await this.page.getByRole('button', { name: 'Click for JS Alert' }).click();
    }

    async triggerConfirm(action: 'accept' | 'dismiss'): Promise<void> {
        this.page.once('dialog', async dialog => {
            if (dialog.message() !== 'I am a JS Confirm') {
                throw new Error(`Unexpected dialog: ${dialog.message()}`);
            }
            if (action === 'accept') {
                await dialog.accept();
            } else {
                await dialog.dismiss();
            }
        });
        await this.page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    }

    async triggerPrompt(text: string): Promise<void> {
        this.page.once('dialog', async dialog => {
            if (dialog.message() !== 'I am a JS prompt') {
                throw new Error(`Unexpected dialog: ${dialog.message()}`);
            }
            await dialog.accept(text);
        });
        await this.page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    }
}
