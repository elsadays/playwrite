import { test, expect } from '@playwright/test';


test('Verify application URL', async ({ page }) => {

    await page.goto('https://admin.dev.shadowchef.co/login');
    const url = await page.url()
    console.log("URL is ",url);

    await expect(page).toHaveURL("https://admin.dev.shadowchef.co/login");
});

test('Valid login', async function ({ page }){
    await page.goto('https://admin.dev.shadowchef.co/login');

    await page.getByPlaceholder("Type your email here").type('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").type('Keyformine19*');
    await page.locator('button:has-text("Login")').first().click();

    await expect(page).toHaveURL('https://admin.dev.shadowchef.co/oni?tab=all');
    await expect(page.locator('div.text-xl.text-black.font-semibold')).toHaveText('Order Dashboard');
    await expect(page.locator('text=Please select a Business to see orders')).toBeVisible();
});

test('Verivy error message', async function ({page}) {

    await page.goto('https://admin.dev.shadowchef.co/login');
    await page.getByPlaceholder("Type your email here").type('elsaday.sianturi@klikit.io');
    await page.getByPlaceholder("Type your password here").type('Keyformine9');
    await page.locator("//button[@class='w-full rounded-sm text-sm mb-5 sc-btn sc-btn-primary w-full rounded-sm text-sm mb-5 sc-btn-xl']").click();

    await expect(page.locator('text=Invalid username or password')).toBeVisible();
    
});

