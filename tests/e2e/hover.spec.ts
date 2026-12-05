import { test, expect } from '../../fixtures/heroku.fixture';

test('hover test', async ({ hoverPage }) => {
  await hoverPage.open();
  await hoverPage.hoverFirstFigure();
  await expect(hoverPage.firstUserName).toHaveText('name: user1');
});