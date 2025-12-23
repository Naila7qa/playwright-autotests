import { Page, Locator, expect } from '@playwright/test';

export class PlaywrightHomePage {
  readonly page: Page;

  // Locators (элементы)
  readonly logoLink: Locator;
  readonly docsLink: Locator;
  readonly apiLink: Locator;
  readonly nodeJsButton: Locator;
  readonly communityLink: Locator;
  readonly githubRepoLink: Locator;
  readonly discordLink: Locator;
  readonly themeToggleButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.logoLink = page.getByRole('link', { name: 'Playwright logo Playwright' });
    this.docsLink = page.getByRole('link', { name: 'Docs' });
    this.apiLink = page.getByRole('link', { name: 'API' });
    this.nodeJsButton = page.getByRole('button', { name: 'Node.js' });
    this.communityLink = page.getByRole('link', { name: 'Community' });
    this.githubRepoLink = page.getByRole('link', { name: 'GitHub repository' });
    this.discordLink = page.getByRole('link', { name: 'Discord server' });
    this.themeToggleButton = page.getByRole('button', { name: 'Switch between dark and light' });
    this.searchButton = page.getByRole('button', { name: 'Search (Ctrl+K)' });
  }

  async open() {
    await this.page.goto('https://playwright.dev/');
  }

  async expectNavigationVisible() {
    await expect(this.logoLink).toBeVisible();
    await expect(this.docsLink).toBeVisible();
    await expect(this.apiLink).toBeVisible();
    await expect(this.nodeJsButton).toBeVisible();
    await expect(this.communityLink).toBeVisible();
    await expect(this.githubRepoLink).toBeVisible();
    await expect(this.discordLink).toBeVisible();
    await expect(this.themeToggleButton).toBeVisible();
    await expect(this.searchButton).toBeVisible();
  }

  async expectNavigationText() {
    await expect(this.logoLink).toContainText('Playwright');
    await expect(this.docsLink).toContainText('Docs');
    await expect(this.apiLink).toContainText('API');
    await expect(this.nodeJsButton).toContainText('Node.js');
    await expect(this.communityLink).toContainText('Community');
  }

  async expectNavigationHrefs() {
    await expect(this.logoLink).toHaveAttribute('href', '/');
    await expect(this.docsLink).toHaveAttribute('href', '/docs/intro');
    await expect(this.apiLink).toHaveAttribute('href', '/docs/api/class-playwright');
    await expect(this.communityLink).toHaveAttribute('href', '/community/welcome');
    await expect(this.githubRepoLink).toHaveAttribute(
      'href',
      'https://github.com/microsoft/playwright',
    );
    await expect(this.discordLink).toHaveAttribute('href', 'https://aka.ms/playwright/discord');
  }
}
