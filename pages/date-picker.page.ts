import { Locator, Page } from '@playwright/test';

export class DatePickerPage {
    readonly trigger: Locator;

    constructor(private page: Page) {
        this.trigger = page.getByTestId('date-custom-trigger');
    }

    async open(): Promise<void> {
        await this.page.goto('https://qa-demo-site-ten.vercel.app/elements/date-picker');
    }

    async selectDateSevenDaysFromToday(): Promise<string> {
        const date = new Date();
        date.setDate(date.getDate() + 7);

        const day = date.getDate();
        const weekday = date.toLocaleString('en-US', { weekday: 'long' });
        const month = date.toLocaleString('en-US', { month: 'long' });
        const year = date.getFullYear();
        const suffix = day % 100 >= 11 && day % 100 <= 13
            ? 'th'
            : ({ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] ?? 'th');

        await this.trigger.click();
        await this.page.getByRole('button', { name: `${weekday}, ${month} ${day}${suffix},` }).click();
        return `${month} ${day}${suffix}, ${year}`;
    }
}
