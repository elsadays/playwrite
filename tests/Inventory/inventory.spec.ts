import { test, expect } from '@playwright/test';

test('Verify inventory report', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });

    await page.goto('https://admin.dev.shadowchef.co/inventory/report');

    await expect(page.locator('text=Inventory Report')).toBeVisible();
    await expect(page.locator('text=Item Setup')).toBeVisible();
    await expect(page.locator('text=Composite Item')).toBeVisible();
    await expect(page.locator('text=Inputs')).toBeVisible();
    await expect(page.locator('text=Supplier Database')).toBeVisible(); 

    // open dropdown
    await page.locator('.sc-select-container').filter({ hasText: 'Select Business' }).click();

    // search for business
    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('.sc-select-search').fill('169');

    // click the business option    
    await page.locator('.sc-select-dropdown-item').filter({ hasText: /169/i }).first().click();

    // Wait for branch selector to appear (branches load after business selection)
    // The selector text might be "Select branch" or "Select branches"
    await page.locator('.sc-select-container').filter({ hasText: /Select.*[Bb]ranch/i }).waitFor({ state: 'visible', timeout: 10000 });
    
    // open branch dropdown
    await page.locator('.sc-select-container').filter({ hasText: /Select.*[Bb]ranch/i }).click();

    // search for branch
    await page.getByPlaceholder('Select branches').waitFor({ state: 'visible', timeout: 5000 });
    await page.getByPlaceholder('Select branches').fill('904');

    // wait for the branch option to appear and click it
    await page.getByPlaceholder('Select branches').click();
   
});