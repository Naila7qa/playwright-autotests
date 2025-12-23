import { test } from '@playwright/test';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';

test.describe('Playwright.dev navigation', () => {
  test('Проверка отображения элементов навигации', async ({ page }) => {
    const home = new PlaywrightHomePage(page);

    await home.open();
    await home.expectNavigationVisible();
  });

  test('Проверка названия элементов навигации', async ({ page }) => {
    const home = new PlaywrightHomePage(page);

    await home.open();
    await home.expectNavigationText();
  });

  test('Проверка атрибутов href элементов навигации', async ({ page }) => {
    const home = new PlaywrightHomePage(page);

    await home.open();
    await home.expectNavigationHrefs();
  });
});
