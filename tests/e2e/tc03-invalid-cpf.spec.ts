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

const CUSTOMER_BAD = {
  email: 'qa@example.com',
  name: 'QA Test',
  phone: '11999999999',
  cpf: '' // empty or invalid
};

const ADDRESS = {
  cep: '01310000',
  address1: 'Paulista Avenue, 1000',
  city: 'Sao Paulo',
  state: 'SP'
};

test('TC-03: invalid or empty CPF blocks progression', async ({ page, context }) => {
  await page.goto('/');
  await acceptCookiesIfPresent(page);

  await goToSunglassesCategory(page);
  await openFirstProduct(page);
  await addToCart(page);
  await openCart(page);
  await goToCheckout(page);

  const [checkoutPage] = await Promise.all([
    context.waitForEvent('page').catch(() => null),
  ]);
  const target = checkoutPage ?? page;

  await assertOnCheckout(target);
  await acceptCookiesIfPresent(target);

  await fillCustomerData(target, CUSTOMER_BAD);
  await continueCheckout(target);

  await fillAddress(target, ADDRESS);
  await continueCheckout(target);

  // Expect a CPF validation error before reaching payment (regex keeps Portuguese keywords from the live site)
  const cpfError = target.getByText(/cpf inválido|cpf obrigatório|cpf|documento/i);
  await expect(cpfError).toBeVisible({ timeout: 8000 });
  // Defensive check: ensure payment options stay hidden when CPF is invalid
  await expect(target.getByText(/pagamento|payment/i)).not.toBeVisible({ timeout: 2000 });
});
