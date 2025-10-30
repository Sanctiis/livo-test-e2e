# LIVO E2E (Playwright)

## Requirements
- Node 20+
- `npm install`
- `npx playwright install --with-deps`

## Run Tests
- `npx playwright test`
- UI: `npx playwright test --ui`
- Report: `npx playwright show-report`

## Notes
- Prefer role- and text-based selectors; avoid dynamic IDs.
- Checkout flows move to `checkout.livo.com.br`. If a new tab opens, the tests already wait via `context.waitForEvent('page')`.
- Do not complete a real payment. The positive path only asserts that the payment step becomes available; the negative path checks validation errors.
- Adjust button and field matchers as the live site changes (regex-based `getByRole` helpers cover the common labels).
