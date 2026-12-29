import { test, expect } from '../../fixtures';

test('GET /api/articles/ returns array and count of articles', async ({ articlesApi }) => {
    const response = await articlesApi.getArticles();
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body).toHaveProperty('articles');
    expect(Array.isArray(body.articles)).toBe(true);
    expect(body).toHaveProperty('articlesCount');
    expect(typeof body.articlesCount).toBe('number');
})