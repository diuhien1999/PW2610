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

test('adds five todos in the entered order', async ({ playwrightDemoPage, page }) => {
  const todos = ['buy milk', 'walk the dog', 'clean the house', 'pay bills', 'call mom'];

  await playwrightDemoPage.openTodoMvc();
  for (const todo of todos) {
    await playwrightDemoPage.addTodo(todo);
  }

  await expect(playwrightDemoPage.todoLabels).toHaveText(todos);
  await expect(page).toHaveURL(/todomvc\.com\/examples\/react\/dist\/?/);
  await expect(playwrightDemoPage.footerNavigation).toBeVisible();
});

test('edits the fourth todo successfully', async ({ playwrightDemoPage }) => {
  const todos = ['buy milk', 'walk the dog', 'clean the house', 'pay bills', 'call mom'];
  const editedTodos = [...todos];
  editedTodos[3] = 'pay credit card';

  await playwrightDemoPage.openTodoMvc();
  for (const todo of todos) {
    await playwrightDemoPage.addTodo(todo);
  }

  await playwrightDemoPage.editTodo(3, 'pay credit card');

  await expect(playwrightDemoPage.todoLabels).toHaveText(editedTodos);
});
