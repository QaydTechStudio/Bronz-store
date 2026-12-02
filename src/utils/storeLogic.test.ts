import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORY_TABS, PRODUCTS, RAQQA_NEIGHBORHOODS } from '../data/catalog';
import {
  buildBagItemKey,
  buildBagWhatsAppUrl,
  buildQuickOrderMessage,
  buildQuickOrderWhatsAppUrl,
  calculateBagCount,
  calculateBagLineSubtotalsUSD,
  calculateBagTotalUSD,
  calculateProductTotalUSD,
  filterProducts,
  formatUSD,
  getFirstAvailableSize,
  isProductOrderable,
  isSizeAvailable,
} from './storeLogic';

test('catalog contains the 6 real products with 21 color variant images and USD prices', () => {
  assert.equal(PRODUCTS.length, 6);
  const allColors = PRODUCTS.flatMap((p) => p.colors);
  assert.equal(allColors.length, 21);

  for (let i = 1; i <= 21; i += 1) {
    assert.ok(
      allColors.some((c) => new RegExp(`^/assets/aistudio/${i}_[a-f0-9]+\\.jpg$`).test(c.image)),
      `Expected color variant with uploaded image ${i}_*.jpg`,
    );
  }

  assert.deepEqual(
    PRODUCTS.map((p) => p.priceUSD),
    [45, 60, 45, 30, 45, 35],
  );
  assert.ok(PRODUCTS.every((p) => p.inStock === true));
  assert.ok(CATEGORY_TABS.every((tab) => filterProducts(PRODUCTS, tab.id).length > 0));
});

test('filterProducts filters by winter, cotton, plus (including 2XL), and offers', () => {
  assert.equal(filterProducts(PRODUCTS, 'all').length, 6);

  const winter = filterProducts(PRODUCTS, 'winter');
  assert.equal(winter.length, 5);

  const cotton = filterProducts(PRODUCTS, 'cotton');
  assert.equal(cotton.length, 1);
  assert.equal(cotton[0].id, 'cotton-fleece-bootcut-set');

  const plus = filterProducts(PRODUCTS, 'plus');
  assert.equal(plus.length, 2);
  assert.ok(plus.every((p) => p.sizes.includes('2XL')));

  const offers = filterProducts(PRODUCTS, 'offers');
  assert.equal(offers.length, 1);
  assert.equal(offers[0].id, 'fur-lined-waterproof-jacket');
});

test('formatUSD formats US Dollar amounts cleanly', () => {
  assert.equal(formatUSD(45), '$45');
  assert.equal(formatUSD(60), '$60');
  assert.equal(formatUSD(-50), '$0');
});

test('calculateProductTotalUSD and calculateBagTotalUSD apply 2-for-$50 bundle offer accurately', () => {
  const jacket = PRODUCTS.find((p) => p.id === 'fur-lined-waterproof-jacket')!;
  assert.equal(calculateProductTotalUSD(jacket, 1), 30);
  assert.equal(calculateProductTotalUSD(jacket, 2), 50);
  assert.equal(calculateProductTotalUSD(jacket, 3), 80);
  assert.equal(calculateProductTotalUSD(jacket, 4), 100);

  const velvetSet = PRODUCTS[0];
  const items = [
    {
      key: buildBagItemKey(jacket.id, 'M', jacket.colors[0].id),
      product: jacket,
      size: 'M' as const,
      color: jacket.colors[0],
      quantity: 1,
    },
    {
      key: buildBagItemKey(jacket.id, 'L', jacket.colors[1].id),
      product: jacket,
      size: 'L' as const,
      color: jacket.colors[1],
      quantity: 1,
    },
    {
      key: buildBagItemKey(velvetSet.id, 'M', velvetSet.colors[0].id),
      product: velvetSet,
      size: 'M' as const,
      color: velvetSet.colors[0],
      quantity: 1,
    },
  ];

  assert.equal(calculateBagCount(items), 3);
  assert.equal(calculateBagTotalUSD(items), 50 + 45);
  assert.deepEqual(calculateBagLineSubtotalsUSD(items), [25, 25, 45]);

  const singleLinePair = [
    {
      key: buildBagItemKey(jacket.id, 'M', jacket.colors[0].id),
      product: jacket,
      size: 'M' as const,
      color: jacket.colors[0],
      quantity: 2,
    },
  ];
  assert.deepEqual(calculateBagLineSubtotalsUSD(singleLinePair), [50]);
  assert.equal(calculateBagTotalUSD(singleLinePair), 50);

  const pairBagUrlAr = buildBagWhatsAppUrl({
    items: singleLinePair,
    neighborhood: RAQQA_NEIGHBORHOODS[0],
    lang: 'ar',
  });
  const pairDecodedAr = decodeURIComponent(pairBagUrlAr.split('?text=')[1]);
  assert.match(pairDecodedAr, /× 2 = \$50 \[القطعتان بـ 50\$\]/);
  assert.match(pairDecodedAr, /المجموع التقديري: \$50/);

  const splitPairUrlEn = buildBagWhatsAppUrl({
    items,
    neighborhood: RAQQA_NEIGHBORHOODS[0],
    lang: 'en',
  });
  const splitPairDecodedEn = decodeURIComponent(splitPairUrlEn.split('?text=')[1]);
  assert.match(splitPairDecodedEn, /× 1 = \$25 \[2 for \$50\]/);
  assert.match(splitPairDecodedEn, /Estimated Total: \$95/);
});

test('buildQuickOrderWhatsAppUrl creates valid wa.me URL with USD price, color variant, and bundle note', () => {
  const jacket = PRODUCTS.find((p) => p.id === 'fur-lined-waterproof-jacket')!;
  const neighborhood = RAQQA_NEIGHBORHOODS[0];
  const color = jacket.colors[1]; // Rose Pink

  const message = buildQuickOrderMessage({
    product: jacket,
    size: '2XL',
    color,
    quantity: 2,
    neighborhood,
    customerName: 'سارة',
    notes: 'بجانب صيدلية النور',
    lang: 'ar',
  });

  assert.match(message, /جاكيت وتر بروف مبطن فرو/);
  assert.match(message, /المقاس: 2XL/);
  assert.match(message, /وردي/);
  assert.match(message, /القطعتان بـ 50\$/);
  assert.match(message, /\$50/);
  assert.match(message, /شارع تل أبيض/);

  const url = buildQuickOrderWhatsAppUrl({
    product: jacket,
    size: '2XL',
    color,
    quantity: 2,
    neighborhood,
    lang: 'ar',
  });

  assert.ok(url.startsWith('https://wa.me/963939472125?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /\$50/);
});

test('buildBagWhatsAppUrl builds multi-item USD order link in English and Arabic', () => {
  const p1 = PRODUCTS[0];
  const items = [
    {
      key: buildBagItemKey(p1.id, 'XL', p1.colors[1].id),
      product: p1,
      size: 'XL' as const,
      color: p1.colors[1],
      quantity: 2,
    },
  ];
  const url = buildBagWhatsAppUrl({
    items,
    neighborhood: RAQQA_NEIGHBORHOODS[1],
    lang: 'en',
  });
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /2-Piece Velvet Set/);
  assert.match(decoded, /Purple/);
  assert.match(decoded, /Al-Mishlab/);
  assert.match(decoded, /\$90/);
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

  const allSizesSoldOut = { ...base, inStock: true, soldOutSizes: ['S', 'M', 'L', 'XL'] };
  assert.equal(isProductOrderable(allSizesSoldOut), false);
  assert.equal(getFirstAvailableSize(allSizesSoldOut), null);
});
