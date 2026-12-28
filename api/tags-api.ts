import type { APIRequestContext } from '@playwright/test';

export class TagsApi {
    readonly url = '/api/tags'
    request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request
    }

    getTags() {
        return this.request.get(this.url)
    }
}