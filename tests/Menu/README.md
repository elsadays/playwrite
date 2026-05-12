# Menu E2E (Playwright)

## Scope
This folder contains Playwright E2E coverage for the Admin **Menu V2** module on the dev environment (`admin.dev.shadowchef.co`).

## Files
- **`menuMFO.spec.ts`**
  - `Verify Menu functionality`
    - Logs into Admin
    - Navigates to `Menu` (`/menu-v2`)
    - Selects business: `"Little Giants LTD`
    - Opens each Menu V2 section:
      - `Menus`
      - `Categories`
      - `Items`
      - `Modifier Groups`
  - `Verify Add New menu`
    - Logs into Admin
    - Navigates to `Menu` (`/menu-v2`)
    - Selects business: `Mangolu Bizz`
    - Opens `Menus`
    - Clicks `Add New`
    - Verifies `Menu Details` panel is visible
    - Fills and asserts:
      - `Menu Name`: `Pizza Test`
      - `Menu description`: `Delicious cheese pizza for testing`
    - Opens `Menu Hours` and opens the hours dropdown (the flow currently stops after opening the dropdown)

- **`test`**
  - A longer recorded flow for creating a menu (includes uploading photos and setting menu hours). This is currently not named with a `.spec.ts` suffix, so it may not be picked up by Playwright’s default test discovery.

## Prerequisites
- Node.js dependencies installed for the `e2e` project
- Playwright installed and browsers set up (depending on how this repo is configured)
- Network access to `https://admin.dev.shadowchef.co`
- A valid Admin account with access to the target businesses used in the tests

## Running the tests
Run from the `e2e` project root.

- Run only the Menu spec:

```bash
npx playwright test tests/Menu/menuMFO.spec.ts
```

- Run with UI mode (if enabled in your project):

```bash
npx playwright test tests/Menu/menuMFO.spec.ts --ui
```

- Run headed (useful for debugging):

```bash
npx playwright test tests/Menu/menuMFO.spec.ts --headed
```

## Notes / Caveats
- The tests currently contain **hardcoded credentials** and use the dev environment. If you plan to share this repo or run in CI, consider switching to environment variables / secrets.
- `Verify Add New menu` does **not** click a final `Save` action. It currently validates form entry and opens the `Menu Hours` section.
- The business selection text includes `"Little Giants LTD` as written in the test; if the label changes in UI, selectors will need updating.
