import type { APIRequestContext } from '@playwright/test';

export class ArticlesApi {
    readonly url = '/api/articles';
    request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    getArticles() {
        return this.request.get(this.url);
    }

}