import { Locator, Page } from '@playwright/test';

export class CheckboxPage {
    readonly firstCheckbox: Locator;
    readonly secondCheckbox: Locator;

    constructor(private page: Page) {
        this.firstCheckbox = page.getByRole('checkbox').first();
        this.secondCheckbox = page.getByRole('checkbox').nth(1);
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/checkboxes', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }

    async checkBoth(): Promise<void> {
        await this.firstCheckbox.check();
        await this.secondCheckbox.check();
    }

    async uncheckBoth(): Promise<void> {
        await this.firstCheckbox.uncheck();
        await this.secondCheckbox.uncheck();
    }
}
