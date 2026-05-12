import { test, expect } from '@playwright/test';

test('Verify links page', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Links page
    await page.goto('https://admin.dev.shadowchef.co/links');
    
    // Verify the page title/header
    await expect(page.locator('text=Links')).toBeVisible({ timeout: 10000 });
    
    // Verify tabs are visible
    const tabsContainer = page.locator('.bg-white.w-full.h-16.p-4.rounded-lg');
    await expect(tabsContainer.getByRole('button', { name: 'Links' })).toBeVisible();
    await expect(tabsContainer.getByRole('button', { name: 'Website' })).toBeVisible();
    
    // Verify placeholder message appears (requires business selection)
    await expect(page.locator('text=You need to select a Business to load Link Settings!')).toBeVisible({ timeout: 5000 });
});

test('Verify links page with business selection', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    await page.goto('https://admin.dev.shadowchef.co/links');
    
    // Wait for page to load
    await expect(page.locator('text=Links')).toBeVisible({ timeout: 10000 });
    
    // Select business
    const businessSelector = page.locator('.sc-select-container').filter({ hasText: 'Select a Business' }).first();
    await businessSelector.waitFor({ state: 'visible', timeout: 5000 });
    await businessSelector.click();
    
    await page.locator('.sc-select-search').waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('.sc-select-search').fill('169');
    
    const businessOption = page.locator('.sc-select-dropdown-item')
        .filter({ hasText: /169/i })
        .first();
    await businessOption.waitFor({ state: 'visible' });
    await businessOption.click();

    const createMessage = page.locator('text=You need to create new Links for this Business!');
    const generalLinks = page.locator('text=General Links');

    const isCreateVisible = await createMessage.isVisible({ timeout: 3000 }).catch(() => false);
    const isGeneralVisible = await generalLinks.isVisible({ timeout: 3000 }).catch(() => false);
    
    expect(isCreateVisible || isGeneralVisible).toBeFalsy();
});

test('Verify links tabs navigation', async function ({ page }) {
    // Login
    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").fill('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").fill('Keyformine19*');
    
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled({ timeout: 5000 });
    await page.getByRole('button', { name: 'Login', exact: true }).click();
  
    await page.waitForURL('**/oni?tab=all', { timeout: 10000 });
    
    // Navigate to Links page
    await page.goto('https://admin.dev.shadowchef.co/links');
    
    // Wait for page to load
    await expect(page.locator('text=Links')).toBeVisible({ timeout: 10000 });
    
    // Helper function to get tabs container
    const getTabsContainer = () => {
        return page.locator('.bg-white.w-full.h-16.p-4.rounded-lg');
    };
    
    // Verify Links tab is active by default
    const linksTab = getTabsContainer().getByRole('button', { name: 'Links' });
    await expect(linksTab).toBeVisible();
    
    // Test Website tab
    await getTabsContainer().getByRole('button', { name: 'Website' }).click();
    // Wait for tab content to load - Website tab should show business selector or placeholder
    const placeholderMessage = page.locator('text=You need to select a Business to load Link Settings!');
    const businessLabel = page.locator('text=Business').first();
    
    // Check if either element is visible
    const hasPlaceholder = await placeholderMessage.isVisible({ timeout: 3000 }).catch(() => false);
    const hasBusinessLabel = await businessLabel.isVisible({ timeout: 3000 }).catch(() => false);
    
    expect(hasPlaceholder || hasBusinessLabel).toBeTruthy();
    
    // Navigate back to Links tab
    await getTabsContainer().getByRole('button', { name: 'Links' }).click();
    await expect(page.locator('text=You need to select a Business to load Link Settings!')).toBeVisible({ timeout: 5000 });
});

