import {test, expect } from '@playwright/test';

test( 'test', async ({page}) => {

    await page.goto('https://blazor.syncfusion.com/demos/datagrid/custom-command?theme=fluent2');
    const row = page.locator('.e-row').nth(1);
    const cell = row.locator('td').last().locator('button');
    await cell.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.waitForTimeout(2000);

});