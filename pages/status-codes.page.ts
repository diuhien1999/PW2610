import { Page } from '@playwright/test';

export class StatusCodesPage {
    constructor(private page: Page) {}

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/status_codes', { waitUntil: 'commit', timeout: 60_000 });
    }

    async openStatusCode(code: '200' | '301' | '404' | '500'): Promise<void> {
        await this.page.getByRole('link', { name: code, exact: true }).click();
    }

    async clickGoHere(): Promise<void> {
        await this.page.getByRole('link', { name: 'here' }).click();
    }

    async goBack(): Promise<void> {
        await this.page.goBack();
    }
}
