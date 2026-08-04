import { test } from '@playwright/test';

test.describe.configure({
    mode: 'parallel'
});

test('Test 1', async ({ page }) => {

    console.log("Executing Test 1");

    await page.goto("https://google.com");

});

test('Test 2', async ({ page }) => {

    console.log("Executing Test 2");

    await page.goto("https://github.com");

});

test('Test 3', async ({ page }) => {

    console.log("Executing Test 3");

    await page.goto("https://playwright.dev");

});