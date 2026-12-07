import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORY_TABS, PRODUCTS, RAQQA_NEIGHBORHOODS } from '../data/catalog';
import {
  buildBagItemKey,
  buildBagWhatsAppUrl,
  buildQuickOrderMessage,
  buildQuickOrderWhatsAppUrl,
  calculateBagCount,
  filterProducts,
  getFirstAvailableSize,
  isProductOrderable,
  isSizeAvailable,
} from './storeLogic';

test('catalog contains all 10 products with valid local image files and no price tags', () => {
  assert.equal(PRODUCTS.length, 10);

  for (const product of PRODUCTS) {
    assert.equal(product.priceUSD, undefined);
    assert.equal(product.price, undefined);
    assert.equal(product.inStock, true);
    for (const color of product.colors) {
      assert.ok(color.image.startsWith('/assets/aistudio/'));
      const diskPath = path.resolve(process.cwd(), 'public', color.image.slice(1));
      assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${diskPath}`);
    }
  }

  const set1 = PRODUCTS.find((p) => p.id === 'soft-fur-jacket-3pc-set')!;
  assert.equal(set1.colors.length, 2);
  assert.deepEqual(set1.sizes, ['S', 'M', 'L', 'XL']);
  assert.equal(set1.noteAr, 'ملاحظة: فيكي تاخدي الجاكيت لحالو');
  assert.equal(set1.noteEn, 'Note: Jacket can also be purchased separately');

  const set2 = PRODUCTS.find((p) => p.id === 'high-quality-fur-vest-3pc-set')!;
  assert.equal(set2.colors.length, 4);
  assert.deepEqual(set2.sizes, ['S', 'M', 'L', 'XL']);

  const set3 = PRODUCTS.find((p) => p.id === 'fleece-parachute-vest-bootcut-3pc')!;
  assert.equal(set3.colors.length, 4);
  assert.deepEqual(set3.sizes, ['40', '41', '42', '43', '44', '45', '46']);

  const set4 = PRODUCTS.find((p) => p.id === 'comfortable-lined-pajama-set')!;
  assert.equal(set4.colors.length, 4);
  assert.deepEqual(set4.sizes, ['M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL']);

  assert.ok(CATEGORY_TABS.every((tab) => filterProducts(PRODUCTS, tab.id).length > 0));
});

test('filterProducts filters by winter, cotton, plus (including 3XL-5XL), and offers', () => {
  assert.equal(filterProducts(PRODUCTS, 'all').length, 10);

  const winter = filterProducts(PRODUCTS, 'winter');
  assert.equal(winter.length, 8);

  const cotton = filterProducts(PRODUCTS, 'cotton');
  assert.equal(cotton.length, 2);
  assert.ok(cotton.some((p) => p.id === 'comfortable-lined-pajama-set'));

  const plus = filterProducts(PRODUCTS, 'plus');
  assert.equal(plus.length, 4);
  assert.ok(plus.some((p) => p.id === 'comfortable-lined-pajama-set'));

  const offers = filterProducts(PRODUCTS, 'offers');
  assert.equal(offers.length, 1);
  assert.equal(offers[0].id, 'fur-lined-waterproof-jacket');
});

test('buildQuickOrderWhatsAppUrl creates valid price-free wa.me URL with no undefined or NaN', () => {
  const set1 = PRODUCTS.find((p) => p.id === 'soft-fur-jacket-3pc-set')!;
  const neighborhood = RAQQA_NEIGHBORHOODS[0];
  const color = set1.colors[1];

  const arMessage = buildQuickOrderMessage({
    product: set1,
    size: 'L',
    color,
    quantity: 1,
    neighborhood,
    customerName: 'سارة',
    notes: 'بجانب صيدلية النور',
    lang: 'ar',
  });

  assert.match(arMessage, /ثلاث قطع جاكيت فرو ناعم نخب أول/);
  assert.match(arMessage, /المقاس: L/);
  assert.match(arMessage, /ملاحظة: فيكي تاخدي الجاكيت لحالو/);
  assert.match(arMessage, /شارع تل أبيض/);
  assert.doesNotMatch(arMessage, /\$|undefined|NaN/);

  const enMessage = buildQuickOrderMessage({
    product: set1,
    size: 'L',
    color,
    quantity: 1,
    neighborhood,
    lang: 'en',
  });
  assert.match(enMessage, /3-Piece Soft Fur Jacket Set/);
  assert.match(enMessage, /Note: Jacket can also be purchased separately/);
  assert.doesNotMatch(enMessage, /\$|undefined|NaN/);

  const url = buildQuickOrderWhatsAppUrl({
    product: set1,
    size: 'L',
    color,
    quantity: 1,
    neighborhood,
    lang: 'ar',
  });
  assert.ok(url.startsWith('https://wa.me/963939472125?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.doesNotMatch(decoded, /\$|undefined|NaN/);
});

test('buildBagWhatsAppUrl builds multi-item price-free order link in English and Arabic', () => {
  const set3 = PRODUCTS.find((p) => p.id === 'fleece-parachute-vest-bootcut-3pc')!;
  const set4 = PRODUCTS.find((p) => p.id === 'comfortable-lined-pajama-set')!;
  const items = [
    {
      key: buildBagItemKey(set3.id, '42', set3.colors[0].id),
      product: set3,
      size: '42' as const,
      color: set3.colors[0],
      quantity: 1,
    },
    {
      key: buildBagItemKey(set4.id, '4XL', set4.colors[2].id),
      product: set4,
      size: '4XL' as const,
      color: set4.colors[2],
      quantity: 2,
    },
  ];

  assert.equal(calculateBagCount(items), 3);

  const enUrl = buildBagWhatsAppUrl({
    items,
    neighborhood: RAQQA_NEIGHBORHOODS[1],
    lang: 'en',
  });
  const decodedEn = decodeURIComponent(enUrl.split('?text=')[1]);
  assert.match(decodedEn, /3-Piece Fleece with Parachute Vest & Bootcut Pants/);
  assert.match(decodedEn, /Comfortable Lined Pajama Set \(4XL/);
  assert.match(decodedEn, /Total Items: 3/);
  assert.match(decodedEn, /Al-Mishlab/);
  assert.doesNotMatch(decodedEn, /\$|undefined|NaN/);

  const arUrl = buildBagWhatsAppUrl({
    items,
    neighborhood: RAQQA_NEIGHBORHOODS[0],
    lang: 'ar',
  });
  const decodedAr = decodeURIComponent(arUrl.split('?text=')[1]);
  assert.match(decodedAr, /فليس 3 قطع مع فيست براشوت بنطلون بوت كات/);
  assert.match(decodedAr, /بيجامة نوم مبطنة مريحة/);
  assert.match(decodedAr, /إجمالي القطع: 3/);
  assert.doesNotMatch(decodedAr, /\$|undefined|NaN/);
});

test('inStock and soldOutSizes helpers accurately report size and product availability', () => {
  const base = PRODUCTS[0];
  assert.equal(base.inStock, true);
  assert.equal(isProductOrderable(base), true);
  assert.equal(isSizeAvailable(base, 'M'), true);
  assert.equal(getFirstAvailableSize(base), 'S');

  const partialSoldOut = { ...base, soldOutSizes: ['S', 'M'] };
  assert.equal(isProductOrderable(partialSoldOut), true);
  assert.equal(isSizeAvailable(partialSoldOut, 'S'), false);
  assert.equal(isSizeAvailable(partialSoldOut, 'M'), false);
  assert.equal(isSizeAvailable(partialSoldOut, 'L'), true);
  assert.equal(getFirstAvailableSize(partialSoldOut), 'L');

  const outOfStock = { ...base, inStock: false };
  assert.equal(isProductOrderable(outOfStock), false);
  assert.equal(isSizeAvailable(outOfStock, 'L'), false);
  assert.equal(getFirstAvailableSize(outOfStock), null);
});
