import { Locator, Page } from '@playwright/test';

export class PlaywrightDemoPage {
    readonly todoInput: Locator;
    readonly todoList: Locator;
    readonly todoLabels: Locator;
    readonly footerNavigation: Locator;
    readonly installationHeading: Locator;

    constructor(private page: Page) {
        this.todoInput = page.getByTestId('text-input');
        this.todoList = page.getByTestId('todo-list');
        this.todoLabels = page.getByTestId('todo-item-label');
        this.footerNavigation = page.getByTestId('footer-navigation');
        this.installationHeading = page.getByRole('heading', { name: 'Installation' });
    }

    async openTodoMvc(): Promise<void> {
        await this.page.goto('https://todomvc.com/examples/react/dist/');
    }

    async openPlaywright(): Promise<void> {
        await this.page.goto('https://playwright.dev/');
    }

    async openGetStarted(): Promise<void> {
        await this.page.getByRole('link', { name: 'Get started' }).click();
    }

    async addTodo(text: string): Promise<void> {
        await this.todoInput.fill(text);
        await this.todoInput.press('Enter');
    }
}
