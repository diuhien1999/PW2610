import { Locator, Page } from '@playwright/test';

export class HoverPage {
    readonly firstFigure: Locator;
    readonly firstUserName: Locator;

    constructor(private page: Page) {
        this.firstFigure = page.getByAltText('User Avatar').first();
        this.firstUserName = page.getByRole('heading', { name: 'name: user1' });
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/hovers', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }

    async hoverFirstFigure(): Promise<void> {
        await this.firstFigure.hover();
    }
}
