import { Locator, Page } from '@playwright/test';

export class FramePage {
    readonly leftFrameBody: Locator;
    readonly middleFrameBody: Locator;
    readonly rightFrameBody: Locator;
    readonly bottomFrameBody: Locator;

    constructor(private page: Page) {
        const topFrame = page.frameLocator("[name='frame-top']");
        // eslint-disable-next-line playwright/no-raw-locators
        this.leftFrameBody = topFrame.frameLocator("[name='frame-left']").locator('body');
        // eslint-disable-next-line playwright/no-raw-locators
        this.middleFrameBody = topFrame.frameLocator("[name='frame-middle']").locator('body');
        // eslint-disable-next-line playwright/no-raw-locators
        this.rightFrameBody = topFrame.frameLocator("[name='frame-right']").locator('body');
        // eslint-disable-next-line playwright/no-raw-locators
        this.bottomFrameBody = page.frameLocator("[name='frame-bottom']").locator('body');
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/nested_frames', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }
}
