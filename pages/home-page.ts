import type { Page } from '@playwright/test';

export class HomePage {
    readonly url = '/';
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open() {
        await this.page.goto(this.url);
    }

    linkNavigation() {
        return this.page.getByRole('navigation').getByRole('link', {name: 'conduit'});
    }

    headingMain() {
        return this.page.getByRole('heading', {level: 1, name: 'conduit'});
    }

    pageDescription() {
        return this.page.getByText('A place to share your knowledge.');
    }

    signUpLink() {
        return this.page.getByRole('link', {name: 'Sign up'});
    }

}