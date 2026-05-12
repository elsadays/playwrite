import { test, expect } from '@playwright/test';

test('Verify order amender page', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Order Amender page
    await page.goto('https://admin.dev.shadowchef.co/order-amender');
    
    // Verify the page title/header
    await expect(page.locator('text=Order Amender')).toBeVisible({ timeout: 10000 });
    
    // Verify filters are visible
    const filtersContainer = page.locator('.bg-white.p-4.rounded.flex.gap-x-4.border.border-grey');
    await expect(filtersContainer).toBeVisible();
    
    // Verify filter selectors are present
    await expect(page.getByText('Business').nth(1)).toBeVisible();
    await expect(page.getByText('Branch', { exact: true })).toBeVisible();
    await expect(page.getByText('Brand').nth(1)).toBeVisible();
  
    // Verify placeholder message appears (requires business, branch, and brand selection)
    await expect(page.locator('text=Please select business, branch, and brand first to proceed')).toBeVisible({ timeout: 5000 });
});

test('Verify order amender with selections', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Order Amender page
    await page.goto('https://admin.dev.shadowchef.co/order-amender');
    
    // Wait for page to load
    await expect(page.locator('text=Order Amender')).toBeVisible({ timeout: 10000 });
    
    // Select Business
    const businessSelector = page.locator('.sc-select-container').filter({ hasText: 'Select Business' }).first();
    await businessSelector.waitFor({ state: 'visible', timeout: 5000 });
    await businessSelector.click();
    
    // Wait for search input and select business
    await page.locator('.icon-key-arrow-down').first().click();
    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('.sc-select-search').fill('169');
    
    const businessOption = page.locator('.sc-select-dropdown-item')
        .filter({ hasText: /169/i })
        .first();
    await businessOption.waitFor({ state: 'visible' });
    await businessOption.click();
    
    // Wait for branch selector to be enabled and select branch
    const branchSelector = page.locator('.sc-select-container').filter({ hasText: 'Select Branch' }).first();
    await branchSelector.waitFor({ state: 'visible', timeout: 10000 });
    await branchSelector.click();
    
    // Wait for dropdown to open and search input to appear
    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('.sc-select-search').fill('efwEFEWFEW');
    
    const branchOption = page.locator('.sc-select-dropdown-item')
        .filter({ hasText: /efwEFEWFEW/i })
        .first();
    await branchOption.waitFor({ state: 'visible' });
    await branchOption.click();
    
    // Wait for brand selector to be enabled and select brand
    const brandSelector = page.locator('.sc-select-container').filter({ hasText: 'Select Brand' }).first();
    await brandSelector.waitFor({ state: 'visible', timeout: 10000 });
    await brandSelector.click();
    
    // Wait for dropdown to open and search input to appear
    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('.sc-select-search').fill('Hello World');
    
    const brandOption = page.locator('.sc-select-dropdown-item')
        .filter({ hasText: /Hello World/i })
        .first();
    await brandOption.waitFor({ state: 'visible' });
    await brandOption.click();
    
    // Wait for cart to load after all selections - verify placeholder disappears
    await expect(page.locator('text=Please select business, branch, and brand first to proceed')).not.toBeVisible({ timeout: 10000 });
    
    // Select Aggregator from cart
    const aggregatorSelector = page.locator('.sc-select-container').filter({ hasText: 'Select Aggregator' }).first();
    await aggregatorSelector.waitFor({ state: 'visible', timeout: 10000 });
    await aggregatorSelector.click();
    
    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('.sc-select-search').fill('gofood');
    
    const aggregatorOption = page.locator('.sc-select-dropdown-item')
        .filter({ hasText: /gofood/i })
        .first();
    await aggregatorOption.waitFor({ state: 'visible' });
    await aggregatorOption.click();
    
    // Verify aggregator settings message appears
    await expect(page.locator('text=gofood settings is not')).toBeVisible({ timeout: 10000 });
    
    // Verify cart area is visible
    const cartArea = page.locator('.flex.flex-col.gap-y-4.w-2\\/3');
    await expect(cartArea).toBeVisible();
});

test('Verify order amender filter interactions', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Order Amender page
    await page.goto('https://admin.dev.shadowchef.co/order-amender');
    
    // Wait for page to load
    await expect(page.locator('text=Order Amender')).toBeVisible({ timeout: 10000 });
    
    // Verify all three filter selectors are present
    const filtersContainer = page.locator('.bg-white.p-4.rounded.flex.gap-x-4.border.border-grey');
    await expect(filtersContainer).toBeVisible();
    
    // Verify Business selector
    const businessLabel = filtersContainer.locator('text=Business');
    await expect(businessLabel).toBeVisible();
    
    // Verify Branch selector (should be disabled initially)
    const branchLabel = filtersContainer.locator('text=Branch');
    await expect(branchLabel).toBeVisible();
    
    // Verify Brand selector (should be disabled initially)
    const brandLabel = filtersContainer.locator('text=Brand');
    await expect(brandLabel).toBeVisible();
    
    // Verify placeholder is shown when no selections are made
    await expect(page.locator('text=Please select business, branch, and brand first to proceed')).toBeVisible();
});

