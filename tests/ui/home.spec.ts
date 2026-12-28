import { test, expect } from '../../fixtures'


test('Home page opens', async ({ page, homePage}) => {
    await homePage.open();

    await expect(page).toHaveTitle('Conduit');
    await expect(homePage.headingMain()).toBeVisible();
    await expect(homePage.linkNavigation()).toBeVisible();
    await expect(homePage.pageDescription()).toBeVisible();
});

test('Sign up link opens Register page', async ({ page, homePage ,registerPage}) => {
    await homePage.open();

    await homePage.signUpLink().click();
    await expect(page).toHaveURL(registerPage.url);
    await expect(registerPage.heading()).toBeVisible();
});