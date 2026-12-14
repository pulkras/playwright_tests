const { test, expect } = require('@playwright/test');

test.describe('Wikipedia: пользовательские сценарии', () => {
  test('главная страница содержит основные элементы', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Wikipedia/);
    await expect(page.locator('#www-wikipedia-org')).toBeVisible();
    await expect(page.locator('#searchInput')).toBeVisible();
    await expect(page.getByText('The Free Encyclopedia', { exact: true })).toBeVisible();
  });

  test('поиск отправляется через форму и показывает результаты', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.locator('#searchInput');
    await searchInput.fill('Playwright');
    await searchInput.press('Enter');

    await expect(page).toHaveURL(/wikipedia\.org\/wiki\/Playwright/);
    await expect(page.locator('#firstHeading')).toContainText('Playwright');
  });

  test('переход из главной страницы к статье через поиск', async ({ page }) => {
    await page.goto('/');

    await page.locator('#searchInput').fill('Software testing');
    await page.locator('#searchInput').press('Enter');

    await expect(page).toHaveURL(/wikipedia\.org\/wiki\//);
    await expect(page.locator('#firstHeading')).toBeVisible();
    await expect(page.locator('#content')).toBeVisible();
  });
});
