import { test, expect } from '@playwright/test';

test('Verify webshop page', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Webshop page
    await page.goto('https://admin.dev.shadowchef.co/webshop');
    
    // Verify the page title/header
    await expect(page.locator('text=Webshop')).toBeVisible({ timeout: 10000 });
    
    // Verify top navigation tabs are visible (not the mode selector buttons)
    // Top tabs are in a container with class "flex flex-row items-center w-4/5"
    const topTabsContainer = page.locator('.bg-white.p-4.rounded-lg.flex.flex-col').locator('.flex.flex-row.items-center.w-4\\/5').first();
    
    await expect(topTabsContainer.getByRole('button', { name: 'QR Settings' })).toBeVisible();
    await expect(topTabsContainer.getByRole('button', { name: 'Foodhall' })).toBeVisible();
    await expect(topTabsContainer.getByRole('button', { name: 'Customization' })).toBeVisible();
    await expect(topTabsContainer.getByRole('button', { name: 'Payment Settings' })).toBeVisible();
    await expect(topTabsContainer.getByRole('button', { name: 'Notice' })).toBeVisible();
    await expect(topTabsContainer.getByRole('button', { name: 'Emergency Delivery Shutdown' })).toBeVisible();

    // Verify placeholder message appears (requires business/branch selection)
    await expect(page.locator('text=You need to select a business')).toBeVisible({ timeout: 5000 });
});

test('Verify webshop with business selection', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Webshop page
    await page.goto('https://admin.dev.shadowchef.co/webshop');
    
    // Verify the page title/header
    await expect(page.locator('text=Webshop')).toBeVisible({ timeout: 10000 });
    
    const topTabsContainer = page.locator('.bg-white.p-4.rounded-lg.flex.flex-col').locator('.flex.flex-row.items-center.w-4\\/5').first();
    
    await expect(topTabsContainer.getByRole('button', { name: 'QR Settings' })).toBeVisible();
    await page.getByRole('button', { name: 'Business', exact: true }).click();
    await page.locator('div').filter({ hasText: /^Select a Business$/ }).nth(2).click();
    await page.getByText('"Little Giants LTD').click();

    // Verify placeholder message appears (requires business/branch selection)
    await expect(page.locator('text=Business Level QR Settings')).toBeVisible({ timeout: 5000 });
});

test('Verify webshop tabs navigation', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Webshop page
    await page.goto('https://admin.dev.shadowchef.co/webshop');
    
    // Wait for page to load
    await expect(page.locator('text=Webshop')).toBeVisible({ timeout: 10000 });
    
    // Helper function to get top tabs container
    const getTopTabsContainer = () => {
        return page.locator('.bg-white.p-4.rounded-lg.flex.flex-col').locator('.flex.flex-row.items-center.w-4\\/5').first();
    };
    
    // Test Foodhall tab (top navigation tab, not the mode selector)
    await getTopTabsContainer().getByRole('button', { name: 'Foodhall' }).click();
    await page.waitForURL('**/webshop/foodhall', { timeout: 10000 });
    await expect(page.locator('text=Foodhall List')).toBeVisible();
    
    // Test Customization tab
    await getTopTabsContainer().getByRole('button', { name: 'Customization' }).click();
    await page.waitForURL('**/webshop/brand-customization', { timeout: 10000 });
    // Verify page loaded by checking for unique customization page content
    await expect(page.locator('text=You need to select a business to load customization settings')).toBeVisible();
    
    // Test Payment Settings tab
    await getTopTabsContainer().getByRole('button', { name: 'Payment Settings' }).click();
    await page.waitForURL('**/webshop/payment-settings', { timeout: 10000 });
    await expect(page.locator('text=You need to select a business to load payment settings')).toBeVisible();
    
    // Test Notice tab
    await getTopTabsContainer().getByRole('button', { name: 'Notice' }).click();
    await page.waitForURL('**/webshop/notice', { timeout: 10000 });
    await expect(page.locator('text=Notice Settings')).toBeVisible();
    
    // Test Emergency Delivery Shutdown tab
    await getTopTabsContainer().getByRole('button', { name: 'Emergency Delivery Shutdown' }).click();
    await page.waitForURL('**/webshop/delivery-shutdown', { timeout: 10000 });
    await expect(page.locator('text=Emergency Webshop Delivery Shutdown')).toBeVisible();
    
    // Navigate back to QR Settings tab
    await getTopTabsContainer().getByRole('button', { name: 'QR Settings' }).click();
    await page.waitForURL('**/webshop', { timeout: 10000 });
    await expect(page.locator('text=You need to select a business to load webshop settings')).toBeVisible();
});

