import { test, expect } from '@playwright/test';

test('verify large due person', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/tables')
    const tableData: string[][] = [];

    const rows = await page.locator('table#table1 tbody tr').all();

    for (const row of rows) {
        const cells = await row.locator('td').all();
        const rowData: string[] = [];

        for (const cell of cells) {
            rowData.push((await cell.innerText()).trim());
        }

        tableData.push(rowData);
    }

   const dueValue = tableData.map(row => parseFloat(row[3].replace('$', '')));

   const maxDueValue = Math.max(...dueValue);

   console.log(dueValue);
   console.log(maxDueValue);

   const indexOfMaxDue = dueValue.indexOf(maxDueValue);
   console.log(indexOfMaxDue);

   const firstPersonWithMaxDue = tableData[indexOfMaxDue][1];
   const lastPersonWithMaxDue = tableData[indexOfMaxDue][0];

   console.log(`First Person with Max Due:  with Due: $${maxDueValue}`);
   expect(`${firstPersonWithMaxDue} ${lastPersonWithMaxDue}`).toBe('Jason Doe');

})

// test('verify min due person', async ({ page }) => {

//     await page.goto('https://the-internet.herokuapp.com/tables')
//     const tableData: string[][] = [];

//     const rows = await page.locator('table#table1 tbody tr').all();

//     for (const row of rows) {
//         const cells = await row.locator('td').all();
//         const rowData: string[] = [];

//         for (const cell of cells) {
//             rowData.push((await cell.innerText()).trim());
//         }

//         tableData.push(rowData);
//     }

//    const dueValue = tableData.map(row => parseFloat(row[3].replace('$', '')));

//    const minDueValue = Math.min(...dueValue);

//    console.log(dueValue);
//    console.log(minDueValue);

//    const indexOfMinDue = dueValue.indexOf(minDueValue);
//    console.log(indexOfMinDue);

//    const firstPersonWithMinDue = tableData[indexOfMinDue][1];
//    const lastPersonWithMinDue = tableData[indexOfMinDue][0];

//    console.log(`First Person with Min Due: ${firstPersonWithMinDue} ${lastPersonWithMinDue} with Due: $${minDueValue}`);
// })

test('verify min due person', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/tables');

    const tableData: string[][] = [];
    const rows = await page.locator('table#table1 tbody tr').all();

    for (const row of rows) {
        const cells = await row.locator('td').all();
        const rowData: string[] = [];

        for (const cell of cells) {
            rowData.push((await cell.innerText()).trim());
        }

        tableData.push(rowData);
    }

    const dueValue = tableData.map(row => parseFloat(row[3].replace('$', '')));
    const minDueValue = Math.min(...dueValue);

    const minDueRows = tableData.filter(row => {
        const value = parseFloat(row[3].replace('$', ''));
        return value === minDueValue;
    });

    console.log('Rows with min due:', minDueRows);

    console.log('Rows with min due:');
    minDueRows.forEach(row => {
        const firstName = row[1];
        const lastName = row[0];
        const due = row[3];

        console.log(`First Person with Min Due: ${firstName} ${lastName} with Due: ${due}`);
    });
});


