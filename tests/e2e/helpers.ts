import { Page, expect } from '@playwright/test';

export async function acceptCookiesIfPresent(page: Page) {
  const btn = page.getByRole('button', { name: /aceitar|accept|ok/i });
  if (await btn.isVisible().catch(() => false)) {
    await btn.click();
  }
}

export async function goToSunglassesCategory(page: Page) {
  // Tenta por texto explícito
  const link = page.getByRole('link', { name: /Óculos de Sol|sol/i });
  await link.first().click();
}

export async function openFirstProduct(page: Page) {
  // Primeiro card clicável dentro da listagem
  const firstProduct = page.locator('a').filter({ has: page.locator('h3, h2, .title, .product-name') }).first();
  await firstProduct.click();
}

export async function addToCart(page: Page) {
  const add = page.getByRole('button', { name: /adicionar ao carrinho|adicionar|comprar|add to cart/i }).or(
    page.getByRole('link', { name: /adicionar ao carrinho|adicionar|comprar|add to cart/i })
  );
  await add.first().click();
}

export async function openCart(page: Page) {
  // Link de carrinho no header ou mini cart
  const cart = page.getByRole('link', { name: /carrinho|sacola|bag|cart/i });
  await cart.first().click();
}

export async function goToCheckout(page: Page) {
  // CTA para finalizar compra que redireciona ao subdomínio checkout.livo.com.br
  const checkoutCta = page.getByRole('link', { name: /finalizar compra|checkout|ir para o checkout/i }).or(
    page.getByRole('button', { name: /finalizar compra|checkout|ir para o checkout/i })
  );
  await checkoutCta.first().click();
}

export async function assertOnCheckout(page: Page) {
  await expect(page).toHaveURL(/checkout\.livo\.com\.br/i, { timeout: 15000 });
}

export async function fillCustomerData(page: Page, data: {
  email: string; name: string; phone: string; cpf?: string;
}) {
  // Default fields
  await page.getByRole('textbox', { name: /e-?mail|email/i }).fill(data.email);
  await page.getByRole('textbox', { name: /nome|name/i }).fill(data.name);
  const phone = page.locator('input[type="tel"], input[name*="phone" i], input[aria-label*="telefone" i]').first();
  await phone.fill(data.phone);
  if (data.cpf !== undefined) {
    const cpf = page.locator('input[name*="cpf" i], input[aria-label*="cpf" i], input[placeholder*="CPF" i]').first();
    await cpf.fill(data.cpf);
  }
}

export async function fillAddress(page: Page, addr: {
  cep: string; address1: string; city: string; state: string;
}) {
  const cep = page.locator('input[name*="cep" i], input[aria-label*="cep" i], input[placeholder*="CEP" i]').first();
  await cep.fill(addr.cep);
  await page.waitForTimeout(800);

  const address1 = page.locator('input[name*="address" i], input[aria-label*="endereço" i]').first();
  await address1.fill(addr.address1);

  const city = page.locator('input[name*="city" i], input[aria-label*="cidade" i]').first();
  await city.fill(addr.city);

  const state = page.locator('input[name*="state" i], input[aria-label*="estado" i]').first();
  await state.fill(addr.state);
}

export async function continueCheckout(page: Page) {
  const next = page.getByRole('button', { name: /continuar|próximo|avançar|next|prosseguir/i }).or(
    page.getByRole('link', { name: /continuar|próximo|avançar|next|prosseguir/i })
  );
  await next.first().click();
}
