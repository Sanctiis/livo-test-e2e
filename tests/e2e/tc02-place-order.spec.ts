import { test, expect } from '@playwright/test';
import {
  acceptCookiesIfPresent,
  goToSunglassesCategory,
  openFirstProduct,
  addToCart,
  openCart,
  goToCheckout,
  assertOnCheckout,
  fillCustomerData,
  fillAddress,
  continueCheckout
} from './helpers';

const CUSTOMER = {
  email: 'qa@example.com',
  name: 'Test QA',
  phone: '11999999999',
  cpf: '12345678909' // dummy
};

const ADDRESS = {
  cep: '01310000',
  address1: 'Av Paulista, 1000',
  city: 'São Paulo',
  state: 'SP'
};

test('TC-02: add product and reach payment step', async ({ page, context }) => {
  await page.goto('/');
  await acceptCookiesIfPresent(page);

  await goToSunglassesCategory(page);
  await openFirstProduct(page);
  await addToCart(page);
  await openCart(page);
  await goToCheckout(page);

  const [checkoutPage] = await Promise.all([
    context.waitForEvent('page').catch(() => null),
    // already clicked at goToCheckout
  ]);
  const target = checkoutPage ?? page;

  await assertOnCheckout(target);
  await acceptCookiesIfPresent(target);

  await fillCustomerData(target, CUSTOMER);
  await continueCheckout(target);

  await fillAddress(target, ADDRESS);
  await continueCheckout(target);

  const paymentHeading = target.getByText(/pagamento|payment|forma de pagamento/i);
  await expect(paymentHeading.or(target.getByRole('heading', { name: /pagamento/i }))).toBeVisible({ timeout: 15000 });
});
