import {test, expect} from '@playwright/test';

test('Home page opens', async ({ page }) => {
    await page.goto('/');
    
    await expect(page).toHaveTitle('Conduit');
    await expect(page.getByRole('navigation').getByRole('link', {name: 'conduit'})).toBeVisible();
    await expect(page.getByRole('heading', {level: 1, name: 'conduit'})).toBeVisible();
    await expect(page.getByText('A place to share your knowledge.')).toBeVisible();
});