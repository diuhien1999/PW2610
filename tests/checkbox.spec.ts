import { test, expect } from '@playwright/test';

/*
Navigate to https://the-internet.herokuapp.com/checkboxes
Check on checkbox1
Verify checkbox1 is checked
Check on checkbox2
Verify checkbox2 is checked
*/

test('checkbox checked', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes')
    await page.locator('#checkboxes input').first().check()
    await expect(page.locator('#checkboxes input').first()).toBeChecked()

    await page.getByRole('checkbox').nth(1).check();
    await expect(page.getByRole('checkbox').nth(1)).toBeChecked()


    // await page.getByRole('checkbox', { name: 'checkbox 2' }).check()
    // await expect(page.getByRole('checkbox', { name: 'checkbox 2' })).toBeChecked()
})

test('checkbox unchecked', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes')

    await page.locator('#checkboxes input').first().uncheck()
    await expect(page.locator('#checkboxes input').first()).not.toBeChecked()

    await page.getByRole('checkbox').nth(1).uncheck();
    await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked()
})

//Sample
test('verify check success',async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes')

    await page.getByRole('checkbox').first().check()
    await expect(page.getByRole('checkbox').first()).toBeChecked()

    await page.getByRole('checkbox').last().check()
    await expect(page.getByRole('checkbox').last()).toBeChecked()
})