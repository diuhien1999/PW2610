import { test, expect } from '../../fixtures/heroku.fixture';

test('has title', async ({ playwrightDemoPage, page }) => {
  await playwrightDemoPage.openPlaywright();
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ playwrightDemoPage }) => {
  await playwrightDemoPage.openPlaywright();
  await playwrightDemoPage.openGetStarted();
  await expect(playwrightDemoPage.installationHeading).toBeVisible();
});

test('todo MVC', async ({ playwrightDemoPage }) => {
  await playwrightDemoPage.openTodoMvc();
  await playwrightDemoPage.addTodo('buy milk');
  await playwrightDemoPage.addTodo('milk');
  await expect(playwrightDemoPage.todoList).toContainText('buy milk');
  await expect(playwrightDemoPage.footerNavigation).toBeVisible();
});
