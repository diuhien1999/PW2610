import { Locator, Page } from '@playwright/test';

export class ContextMenuPage {
    readonly hotSpot: Locator;

    constructor(private page: Page) {
        // The hot-spot element has no accessible role or test id.
        // eslint-disable-next-line playwright/no-raw-locators
        this.hotSpot = page.locator('#hot-spot');
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/context_menu', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }

    async openContextMenu(): Promise<void> {
        await this.hotSpot.click({ button: 'right' });
    }
}
