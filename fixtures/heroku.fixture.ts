import { test as base } from '@playwright/test';
import { CheckboxPage } from '../pages/checkbox.page';
import { ContextMenuPage } from '../pages/context-menu.page';
import { DatePickerPage } from '../pages/date-picker.page';
import { DragDropPage } from '../pages/drag-drop.page';
import { DropdownPage } from '../pages/dropdown.page';
import { FramePage } from '../pages/frame.page';
import { HoverPage } from '../pages/hover.page';
import { JavaScriptAlertPage } from '../pages/javascript-alert.page';
import { LoginPage } from '../pages/login.page';
import { PlaywrightDemoPage } from '../pages/playwright-demo.page';
import { StatusCodesPage } from '../pages/status-codes.page';
import { TablePage } from '../pages/table.page';

type HerokuFixtures = {
    checkboxPage: CheckboxPage,
    contextMenuPage: ContextMenuPage,
    datePickerPage: DatePickerPage,
    dragDropPage: DragDropPage,
    dropdownPage: DropdownPage,
    framePage: FramePage,
    hoverPage: HoverPage,
    javaScriptAlertPage: JavaScriptAlertPage,
    loginPage: LoginPage,
    playwrightDemoPage: PlaywrightDemoPage,
    statusCodesPage: StatusCodesPage,
    tablePage: TablePage,
}

export const test = base.extend<HerokuFixtures>({
    checkboxPage: async ({ page }, use) => {
        await use(new CheckboxPage(page));
    },
    contextMenuPage: async ({ page }, use) => {
        await use(new ContextMenuPage(page));
    },
    datePickerPage: async ({ page }, use) => {
        await use(new DatePickerPage(page));
    },
    dragDropPage: async ({ page }, use) => {
        await use(new DragDropPage(page));
    },
    dropdownPage: async ({ page }, use) => {
        await use(new DropdownPage(page));
    },
    framePage: async ({ page }, use) => {
        await use(new FramePage(page));
    },
    hoverPage: async ({ page }, use) => {
        await use(new HoverPage(page));
    },
    javaScriptAlertPage: async ({ page }, use) => {
        await use(new JavaScriptAlertPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    playwrightDemoPage: async ({ page }, use) => {
        await use(new PlaywrightDemoPage(page));
    },
    statusCodesPage: async ({ page }, use) => {
        await use(new StatusCodesPage(page));
    },
    tablePage: async ({ page }, use) => {
        await use(new TablePage(page));
    }
});

export { expect } from '@playwright/test';