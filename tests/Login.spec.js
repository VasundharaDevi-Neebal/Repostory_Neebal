import { test, expect } from '@playwright/test';

import { LoginPage } from '../Pages/LoginPage.js';

test('Verify Login', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com');

    const login = new LoginPage(page);

    await login.login("Admin", "admin123");

    await expect(page).toHaveURL(/dashboard/);
    console.log("updated a file");

});