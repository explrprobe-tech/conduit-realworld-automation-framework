import { test as base } from '@playwright/test';
import { HomePage } from './pages/home-page';
import { RegisterPage } from './pages/register-page'
import { TagsApi } from './api/tags-api';
import { ArticlesApi } from './api/articles-api';

type Fixtures = {
    homePage: HomePage;
    registerPage: RegisterPage;
    tagsApi: TagsApi;
    articlesApi: ArticlesApi;
};

export const test = base.extend<Fixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    tagsApi: async ({ request }, use) => {
        await use(new TagsApi(request));
    },
    articlesApi: async ({ request }, use) => {
        await use(new ArticlesApi(request));
    }
});

export { expect } from '@playwright/test';