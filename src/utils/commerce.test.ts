import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  calculateCartTotals,
  convertAmount,
  filterAndSortProducts,
  formatMoney,
  getUnitPriceInr,
  validateCheckoutForm,
} from './commerce';

test('getUnitPriceInr applies 50ml and 100ml multipliers accurately', () => {
  assert.equal(getUnitPriceInr(3000, '100ml'), 3000);
  assert.equal(getUnitPriceInr(3000, '50ml'), 2040);
});

test('convertAmount converts INR into USD, AED, SAR, EUR, and GBP', () => {
  assert.equal(convertAmount(2500, 'INR'), 2500);
  assert.ok(convertAmount(2500, 'USD') > 25 && convertAmount(2500, 'USD') < 35);
  assert.ok(convertAmount(2500, 'AED') > 100 && convertAmount(2500, 'AED') < 120);
  assert.ok(convertAmount(2500, 'EUR') > 24 && convertAmount(2500, 'EUR') < 32);
  assert.ok(convertAmount(2500, 'GBP') > 20 && convertAmount(2500, 'GBP') < 28);
});

test('formatMoney formats symbols cleanly across English and Arabic', () => {
  assert.equal(formatMoney(2519, 'INR', 'en'), '₹2,519');
  assert.match(formatMoney(2519, 'AED', 'en'), /^AED \d+/);
  assert.match(formatMoney(2519, 'AED', 'ar'), /د\.إ$/);
  assert.match(formatMoney(2519, 'USD', 'en'), /^\$\d+\.\d{2}$/);
});

test('filterAndSortProducts filters by category, note, and bilingual query', () => {
  const prive = filterAndSortProducts(PRODUCTS, {
    category: 'prive',
    note: 'all',
    query: '',
    sortBy: 'featured',
  });
  assert.ok(prive.length >= 2);
  assert.ok(prive.every((p) => p.isPrive));

  const oud = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    note: 'oud',
    query: '',
    sortBy: 'featured',
  });
  assert.equal(oud.length, 1);
  assert.equal(oud[0].id, 'royal-tobacco-oud');

  const arabicMatch = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    note: 'all',
    query: 'برغموت',
    sortBy: 'featured',
  });
  assert.ok(arabicMatch.some((p) => p.id === 'freeze'));

  const sortedLow = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    note: 'all',
    query: '',
    sortBy: 'price-asc',
  });
  assert.ok(sortedLow[0].priceInr <= sortedLow[sortedLow.length - 1].priceInr);
});

test('calculateCartTotals handles promo codes and free shipping thresholds', () => {
  const emptyTotals = calculateCartTotals([], PRODUCTS, null);
  assert.equal(emptyTotals.itemCount, 0);
  assert.equal(emptyTotals.shippingInr, 0);
  assert.equal(emptyTotals.totalInr, 0);

  const smallCart = calculateCartTotals(
    [{ productId: 'freeze', size: '100ml', quantity: 1 }],
    PRODUCTS,
    null
  );
  assert.equal(smallCart.subtotalInr, 2610);
  assert.equal(smallCart.freeShippingUnlocked, false);
  assert.equal(smallCart.shippingInr, 299);
  assert.equal(smallCart.totalInr, 2909);

  const promoCart = calculateCartTotals(
    [{ productId: 'samah-pearl', size: '100ml', quantity: 1 }],
    PRODUCTS,
    'riiffs10'
  );
  assert.equal(promoCart.promoApplied, true);
  assert.equal(promoCart.discountInr, 396);
  assert.equal(promoCart.freeShippingUnlocked, true);
  assert.equal(promoCart.shippingInr, 0);
  assert.equal(promoCart.totalInr, 3959 - 396);
});

test('validateCheckoutForm catches invalid inputs in English and Arabic', () => {
  const invalidForm = {
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    address: 'St',
    city: '',
    postalCode: '1',
    paymentMethod: 'cod' as const,
  };
  const enErrors = validateCheckoutForm(invalidForm, 'en');
  assert.equal(Object.keys(enErrors).length, 6);

  const arErrors = validateCheckoutForm(invalidForm, 'ar');
  assert.equal(Object.keys(arErrors).length, 6);
  assert.match(arErrors.fullName ?? '', /الاسم/);

  const validErrors = validateCheckoutForm(
    {
      fullName: 'Amina Hassan',
      email: 'amina@example.com',
      phone: '+971 50 123 4567',
      address: 'Al Wasl Road, Villa 14',
      city: 'Dubai',
      postalCode: '00000',
      paymentMethod: 'card',
    },
    'en'
  );
  assert.equal(Object.keys(validErrors).length, 0);
});
