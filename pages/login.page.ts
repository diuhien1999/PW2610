import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly errorMessage : Locator;
    readonly successHeading: Locator;
    constructor(private page: Page) {
        this.page = page;
        this.errorMessage = page.getByText(/Your (username|password) is invalid!/);
        this.successHeading = page.getByRole('heading', { name: /Welcome to the Secure Area/ });
        
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }
    
    async login(username: string, password: string): Promise<void> {
        await this.page.getByRole('textbox', { name: 'Username' }).fill(username);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: ' Login' }).click();
    }
    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.textContent() || '';
    }

    async isLoginSuccessful(): Promise<boolean> {
        await this.successHeading.waitFor({ state: 'visible' });
        return true;
    }
}