import { test, expect } from '@playwright/test';

test('Verify order overview', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    await expect(page.locator('text=Please select a Business to see orders')).toBeVisible();

    await page.locator('.sc-select-container').filter({ hasText: 'Select Business' }).click();

    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('.sc-select-search').fill('169');

    const businessOption = page.locator('.sc-select-dropdown-item')
        .filter({ hasText: /169/i })
        .first();
    await businessOption.waitFor({ state: 'visible' });
    await businessOption.click();

    await expect(page.locator('text=Please select a Business to see orders')).not.toBeVisible({ timeout: 10000 });

    // await page.locator('text=Brands').waitFor({ state: 'visible', timeout: 10000 }); // error
    // const brandsSelector = page.locator('.sc-select-container').filter({ hasText: 'Brands' });
    // await brandsSelector.waitFor({ state: 'visible', timeout: 5000 });
    // await brandsSelector.click();

    // await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 5000 });
    // await page.locator('.sc-select-search').fill('hello'); // Use a brand that exists

    // const brandOption = page.locator('.sc-select-dropdown-item')
    //     .filter({ hasText: /hello/i })
    //     .first();
    // await brandOption.waitFor({ state: 'visible' });
    // await brandOption.click();

    // Verify the business was selected
});