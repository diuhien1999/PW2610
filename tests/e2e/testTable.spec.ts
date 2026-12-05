import { test, expect } from '../../fixtures/heroku.fixture';

test('verify large due person', async ({ tablePage }) => {
    await tablePage.open();
    const maxDuePersons = await tablePage.getMaxDuePerson('table1');
    expect(maxDuePersons).toStrictEqual(['Jason Doe']);
});

test('verify min due person', async ({ tablePage }) => {
    await tablePage.open();
    const minDuePersons = await tablePage.getMinDuePerson('table1');
    expect(minDuePersons).toStrictEqual(['John Smith', 'Tim Conway']);
});
