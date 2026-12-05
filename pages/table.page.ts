import {Page} from '@playwright/test';

type RowData = {
    firstname: string;
    lastname: string;
    due: string;
}

export class TablePage {

    constructor(private page: Page) {
        this.page = page;
    }

    async open(): Promise<void> {
        await this.page.goto('https://the-internet.herokuapp.com/tables', { waitUntil: 'domcontentloaded', timeout: 60_000 });
    }

    async getTableData(tableId: string): Promise<RowData[]> {
        const table = tableId === 'table1'
            ? this.page.getByRole('table').first()
            : this.page.getByRole('table').last();
        const rows = table.getByRole('row');
        const rowCount = await rows.count();
        const data: RowData[] = [];

        for (let i = 1; i < rowCount; i++) {
            const row = rows.nth(i);
            const cells = row.getByRole('cell');
            const cellCount = await cells.count();
            const rowData: RowData = {
                firstname: '',
                lastname: '',
                due: ''
            };

            for (let j = 0; j < cellCount; j++) {
                const cellText = await cells.nth(j).textContent();
                switch (j) {
                    case 0:
                        rowData.firstname = cellText?.trim() || '';
                        break;
                    case 1:
                        rowData.lastname = cellText?.trim() || '';
                        break;
                    case 3:
                        rowData.due = cellText?.trim() || '';
                        break;
                }
            }
            data.push(rowData);
        }
        return data;
    }
    async getMaxDuePerson(tableId: string): Promise<string[]> {
        const tableData = await this.getTableData(tableId);
        const dueValues = tableData.map(row => parseFloat(row.due.replace('$', '')));
        const maxDue = Math.max(...dueValues);
        const maxDuePerson: string[] = tableData
            .filter(row => parseFloat(row.due.replace('$', '')) === maxDue)
            .map(row => `${row.lastname} ${row.firstname}`);
        return maxDuePerson;
    }
    async getMinDuePerson(tableId: string): Promise<string[]> {
        const tableData = await this.getTableData(tableId);
        const dueValues = tableData.map(row => parseFloat(row.due.replace('$', '')));
        const minDue = Math.min(...dueValues);
        const minDuePerson: string[] = tableData
            .filter(row => parseFloat(row.due.replace('$', '')) === minDue)
            .map(row => `${row.lastname} ${row.firstname}`);
        return minDuePerson;
    }
}