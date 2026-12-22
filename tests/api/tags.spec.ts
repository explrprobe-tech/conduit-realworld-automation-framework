import { test, expect } from '@playwright/test';

test('GET /api/tags returns array', async ({ request }) => {
    const response =  await request.get('/api/tags');
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body).toHaveProperty("tags");
    expect(Array.isArray(body.tags)).toBe(true);

});