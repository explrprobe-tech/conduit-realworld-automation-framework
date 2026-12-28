import type { Page } from '@playwright/test';

export class RegisterPage {
    readonly url = '/#/register'
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open() {
        await this.page.goto(this.url);
    }

    heading() {
        return this.page.getByRole('heading', {level: 1, name: 'Sign up'});
    }
}