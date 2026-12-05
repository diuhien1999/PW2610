import { Locator, Page } from '@playwright/test';

export class DragDropPage {
    readonly columnA: Locator;
    readonly columnB: Locator;

    constructor(private page: Page) {
        // Column ids are the only stable drag targets on this legacy demo.
        // eslint-disable-next-line playwright/no-raw-locators
        this.columnA = page.locator('#column-a');
        // eslint-disable-next-line playwright/no-raw-locators
        this.columnB = page.locator('#column-b');
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/drag_and_drop', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }

    async dragColumnAToColumnB(): Promise<void> {
        await this.columnA.dragTo(this.columnB);
    }
}
