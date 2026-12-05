// import { test, expect } from '@playwright/test';

// /*
// Navigate to https://the-internet.herokuapp.com/dropdown
// Select "option 1"
// Validate "option 1" is selected
// */

// test('dropdown option selected', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/dropdown');
//     await page.locator('#dropdown').selectOption('option 1');
//     await expect(page.locator('#dropdown')).toHaveValue('option 1');
// });

// //Sample
// test('verify select a option success',async ({page}) => {
//     await page.goto('https://the-internet.herokuapp.com/dropdown');

//     await page.getByRole('combobox').selectOption({label: 'Option 1'}); 
//     await expect(page.locator('#dropdown')).toHaveValue('1');

//      await page.getByRole('combobox').selectOption([]);
// })

// test('verify selecting multiple options success',async ({page}) => {
//     await page.goto('https://qa-demo-site-ten.vercel.app/elements/dropdown')
    
//     await page.getByTestId('dropdown-multiple')
//     .selectOption(['Java','Go']); // select multiple options

//     await expect(page.getByTestId('dropdown-multiple')).toHaveValues(['java','go']); // verify multiple options are selected
// })