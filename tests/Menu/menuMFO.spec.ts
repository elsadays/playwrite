import { test, expect } from "@playwright/test";

test("Verify Menu functionality", async function ({ page }) {
  // Login
  await page.goto("https://admin.dev.shadowchef.co/login");
  await page
    .getByPlaceholder("Type your email here")
    .fill("elsaday.sianturi@klikit.io");
  await page.getByPlaceholder("Type your password here").fill("Keyformine19*");

  await expect(
    page.getByRole("button", { name: "Login", exact: true }),
  ).toBeEnabled({ timeout: 5000 });
  await page.getByRole("button", { name: "Login", exact: true }).click();

  await page.waitForURL("**/oni?tab=all", { timeout: 10000 });

  // Navigate to Menu V2 page
  await page.goto("https://admin.dev.shadowchef.co/menu-v2");
  await page.getByRole("link", { name: "Menu", exact: true }).click();
  await page
    .locator("div")
    .filter({ hasText: /^Select Business$/ })
    .nth(1)
    .click();
  await page.getByText('"Little Giants LTD').click();
  await expect(page.getByRole("button", { name: "Menus" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Categories" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Items" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Modifier Groups" }),
  ).toBeVisible();
});

test("Verify Menu functionality - without selecting business (Negative)", async ({ page }) => {
 
  await page.goto("https://admin.dev.shadowchef.co/login");
  await page.getByPlaceholder("Type your email here")
    .fill("elsaday.sianturi@klikit.io");
  await page.getByPlaceholder("Type your password here")
    .fill("Keyformine19*");
  await page.getByRole("button", { name: "Login", exact: true }).click();
  await page.waitForURL("**/oni?tab=all", { timeout: 10000 });

  await page.goto("https://admin.dev.shadowchef.co/menu-v2");

  // ❌ Do NOT select business
  
  // Verify panels are NOT visible
  await expect(page.getByRole("button", { name: "Menus" }))
    .not.toBeVisible();

  await expect(page.getByRole("button", { name: "Categories" }))
    .not.toBeVisible();

  await expect(page.getByRole("button", { name: "Items" }))
    .not.toBeVisible();

  await expect(page.getByRole("button", { name: "Modifier Groups" }))
    .not.toBeVisible();
});

test("Verify Add New menu", async function ({ page }) {
  // Login
  await page.goto("https://admin.dev.shadowchef.co/login");
  await page
    .getByPlaceholder("Type your email here")
    .fill("elsaday.sianturi@klikit.io");
  await page.getByPlaceholder("Type your password here").fill("Keyformine19*");

  await expect(
    page.getByRole("button", { name: "Login", exact: true }),
  ).toBeEnabled({ timeout: 5000 });
  await page.getByRole("button", { name: "Login", exact: true }).click();

  await page.waitForURL("**/oni?tab=all", { timeout: 10000 });
  await page.goto("https://admin.dev.shadowchef.co/menu-v2");
  await page.getByRole("link", { name: "Menu", exact: true }).click();
  await page.locator(".icon-key-arrow-down").first().click();
  await page
    .getByRole("textbox", { name: "Select Business" })
    .fill("Mangolu Bizz");
  await page.getByText("Mangolu Bizz").click();
  await page.getByRole("button", { name: "Menus" }).click();

  // Click "Add New" button
  await page.locator("button").filter({ hasText: "Add New" }).click();

  // Wait for menu details panel to open
  await page.waitForSelector("text=Menu Details", { timeout: 5000 });

  // Fill Menu Name (using placeholder selector)
  await page.getByPlaceholder("Menu Name").fill("Pizza Test");

  // Fill Menu Description (using placeholder selector)
  await page
    .getByPlaceholder("Menu description (MAX 1000 characters)")
    .fill("Delicious cheese pizza for testing");

  // Verify form values
  await expect(page.getByPlaceholder("Menu Name")).toHaveValue("Pizza Test");
  await expect(
    page.getByPlaceholder("Menu description (MAX 1000 characters)"),
  ).toHaveValue("Delicious cheese pizza for testing");
  await page.getByText("Menu Hours", { exact: true }).click();
  await page.locator("i.sc-select-dropdown-icon.rotate-0").click();
});
