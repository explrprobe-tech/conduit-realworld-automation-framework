import { test, expect } from '../../fixtures';

test('GET /api/tags returns array', async ({ tagsApi }) => {
    const response = await tagsApi.getTags();
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body).toHaveProperty('tags');
    expect(Array.isArray(body.tags)).toBe(true);
})