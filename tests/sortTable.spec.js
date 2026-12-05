// import { test, expect } from '@playwright/test';

// test('verify Last Name column sorts A-Z when clicking header', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/tables');

//     const lastNameCells = page.locator('#table1 tbody tr td:nth-child(1)');

//     // 1. list Last Name before sort
//     const beforeSortNames = await lastNameCells.allTextContents();
//     console.log('Before sort:', beforeSortNames);

//     // 2. expected results after sort
//     const expectedSortedNames = [...beforeSortNames].sort((a, b) => a.localeCompare(b));
//     console.log('Expected sorted names:', expectedSortedNames);

//     // 3. Click header Last Name to sort
//     await page.locator('#table1 th', { hasText: 'Last Name' }).click();

//     // 4. actual results after sort
//     const actualSortedNames = await lastNameCells.allTextContents();
//     console.log('Actual sorted names:', actualSortedNames);

//     // 5. Verify
//     expect(actualSortedNames).toEqual(expectedSortedNames);
// });