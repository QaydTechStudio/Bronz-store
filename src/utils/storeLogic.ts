import { STORE_WHATSAPP_NUMBER } from '../data/catalog';
import {
  BagItem,
  CategoryId,
  Language,
  Product,
  ProductColor,
  ProductSize,
  RaqqaNeighborhood,
} from '../types/store';

export function filterProducts(products: Product[], category: CategoryId): Product[] {
  if (category === 'all') {
    return products;
  }
  if (category === 'offers') {
    return products.filter((p) => Boolean(p.isOffer || p.bundleOfferAr));
  }
  if (category === 'plus') {
    return products.filter(
      (p) =>
        p.category === 'plus' ||
        Boolean(p.isPlusSizeFriendly) ||
        p.sizes.includes('2XL') ||
        p.sizes.includes('XXL'),
    );
  }
  return products.filter((p) => p.category === category);
}

export function formatUSD(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return `$${new Intl.NumberFormat('en-US').format(safe)}`;
}

export function calculateProductTotalUSD(product: Product, quantity: number): number {
  const qty = Math.max(0, Math.floor(quantity));
  if (product.bundlePairPriceUSD && qty >= 2) {
    const pairs = Math.floor(qty / 2);
    const remainder = qty % 2;
    return pairs * product.bundlePairPriceUSD + remainder * product.priceUSD;
  }
  return product.priceUSD * qty;
}

export function calculateBagLineSubtotalsUSD(items: BagItem[]): number[] {
  const qtyByProductId = new Map<string, { product: Product; totalQty: number }>();

  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    const existing = qtyByProductId.get(item.product.id);
    if (existing) {
      existing.totalQty += qty;
    } else {
      qtyByProductId.set(item.product.id, {
        product: item.product,
        totalQty: qty,
      });
    }
  }

  const remainingPairedUnits = new Map<string, number>();
  const pairedUnitIndex = new Map<string, number>();

  for (const [productId, entry] of qtyByProductId.entries()) {
    const pairPrice = entry.product.bundlePairPriceUSD;
    const pairedUnits =
      pairPrice && entry.totalQty >= 2 ? Math.floor(entry.totalQty / 2) * 2 : 0;
    remainingPairedUnits.set(productId, pairedUnits);
    pairedUnitIndex.set(productId, 0);
  }

  return items.map((item) => {
    const qty = Math.max(0, Math.floor(item.quantity));
    if (qty === 0) return 0;

    const pairPrice = item.product.bundlePairPriceUSD;
    const availablePaired = remainingPairedUnits.get(item.product.id) ?? 0;

    if (!pairPrice || availablePaired <= 0) {
      return item.product.priceUSD * qty;
    }

    const unitsInBundle = Math.min(availablePaired, qty);
    const regularUnits = qty - unitsInBundle;
    remainingPairedUnits.set(item.product.id, availablePaired - unitsInBundle);

    let bundleCost = 0;
    let unitOffset = pairedUnitIndex.get(item.product.id) ?? 0;
    const lowHalf = Math.floor(pairPrice / 2);
    const highHalf = Math.ceil(pairPrice / 2);

    for (let u = 0; u < unitsInBundle; u += 1) {
      bundleCost += unitOffset % 2 === 0 ? lowHalf : highHalf;
      unitOffset += 1;
    }
    pairedUnitIndex.set(item.product.id, unitOffset);

    return bundleCost + regularUnits * item.product.priceUSD;
  });
}

export function calculateBagTotalUSD(items: BagItem[]): number {
  const qtyByProductId = new Map<string, { product: Product; quantity: number }>();

  for (const item of items) {
    const existing = qtyByProductId.get(item.product.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      qtyByProductId.set(item.product.id, {
        product: item.product,
        quantity: item.quantity,
      });
    }
  }

  let total = 0;
  for (const entry of qtyByProductId.values()) {
    total += calculateProductTotalUSD(entry.product, entry.quantity);
  }
  return total;
}

export function calculateBagCount(items: BagItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function buildBagItemKey(productId: string, size: ProductSize, colorId: string): string {
  return `${productId}__${size}__${colorId}`;
}

export function isSizeAvailable(product: Product, size: ProductSize | string): boolean {
  if (!product.inStock) {
    return false;
  }
  return !(product.soldOutSizes?.includes(size) ?? false);
}

export function getFirstAvailableSize(product: Product): ProductSize | null {
  if (!product.inStock) {
    return null;
  }
  const available = product.sizes.find((s) => !(product.soldOutSizes?.includes(s) ?? false));
  return available ?? null;
}

export function isProductOrderable(product: Product): boolean {
  return getFirstAvailableSize(product) !== null;
}

export interface QuickOrderMessageParams {
  product: Product;
  size: ProductSize;
  color: ProductColor;
  quantity: number;
  neighborhood: RaqqaNeighborhood;
  customerName?: string;
  notes?: string;
  lang: Language;
}

export function buildQuickOrderMessage(params: QuickOrderMessageParams): string {
  const { product, size, color, quantity, neighborhood, customerName, notes, lang } = params;
  const total = calculateProductTotalUSD(product, quantity);
  const bundleNote = lang === 'ar' ? product.bundleOfferAr : product.bundleOfferEn;

  if (lang === 'en') {
    const lines = [
      'Hello Bronz Boutique (Raqqa), I would like to order:',
      `• Item: ${product.nameEn}`,
      `• Fabric: ${product.fabricEn}`,
      `• Size: ${size}`,
      `• Color: ${color.nameEn}`,
      `• Quantity: ${quantity}`,
      `• Unit Price: ${formatUSD(product.priceUSD)}`,
    ];
    if (bundleNote) {
      lines.push(`• Special Offer: ${bundleNote}`);
    }
    lines.push(`• Total: ${formatUSD(total)} (Cash on Delivery)`);
    lines.push(`• Raqqa Neighborhood: ${neighborhood.nameEn}`);
    if (customerName?.trim()) {
      lines.push(`• Name: ${customerName.trim()}`);
    }
    if (notes?.trim()) {
      lines.push(`• Address Notes: ${notes.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'مرحباً بوتيك برونز (الرقة)، أود طلب الموديل التالي:',
    `• الموديل: ${product.nameAr}`,
    `• الخامة: ${product.fabricAr}`,
    `• المقاس: ${size}`,
    `• اللون: ${color.nameAr}`,
    `• الكمية: ${quantity}`,
    `• سعر القطعة: ${formatUSD(product.priceUSD)}`,
  ];
  if (bundleNote) {
    lines.push(`• عرض خاص: ${bundleNote}`);
  }
  lines.push(`• السعر الإجمالي: ${formatUSD(total)} (الدفع عند الاستلام)`);
  lines.push(`• الحي في الرقة: ${neighborhood.nameAr}`);
  if (customerName?.trim()) {
    lines.push(`• الاسم: ${customerName.trim()}`);
  }
  if (notes?.trim()) {
    lines.push(`• تفاصيل العنوان: ${notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildQuickOrderWhatsAppUrl(
  params: QuickOrderMessageParams,
  phoneNumber: string = STORE_WHATSAPP_NUMBER,
): string {
  const message = buildQuickOrderMessage(params);
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export interface BagOrderMessageParams {
  items: BagItem[];
  neighborhood?: RaqqaNeighborhood;
  lang: Language;
}

export function buildBagWhatsAppUrl(
  params: BagOrderMessageParams,
  phoneNumber: string = STORE_WHATSAPP_NUMBER,
): string {
  const { items, neighborhood, lang } = params;
  const lineSubtotals = calculateBagLineSubtotalsUSD(items);
  const total = calculateBagTotalUSD(items);

  if (lang === 'en') {
    const itemLines = items.map((item, idx) => {
      const lineTotal = lineSubtotals[idx];
      const regularLine = item.product.priceUSD * item.quantity;
      const bundle =
        lineTotal < regularLine && item.product.bundleOfferEn
          ? ` [${item.product.bundleOfferEn}]`
          : '';
      return `${idx + 1}. ${item.product.nameEn} (${item.size}, ${item.color.nameEn}) × ${item.quantity} = ${formatUSD(lineTotal)}${bundle}`;
    });
    const lines = [
      'Hello Bronz Boutique (Raqqa), here is my order bag:',
      ...itemLines,
      `Estimated Total: ${formatUSD(total)} (Cash on Delivery)`,
    ];
    if (neighborhood) {
      lines.push(`Raqqa Neighborhood: ${neighborhood.nameEn}`);
    }
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const itemLines = items.map((item, idx) => {
    const lineTotal = lineSubtotals[idx];
    const regularLine = item.product.priceUSD * item.quantity;
    const bundle =
      lineTotal < regularLine && item.product.bundleOfferAr
        ? ` [${item.product.bundleOfferAr}]`
        : '';
    return `${idx + 1}. ${item.product.nameAr} (مقاس ${item.size}، لون ${item.color.nameAr}) × ${item.quantity} = ${formatUSD(lineTotal)}${bundle}`;
  });
  const lines = [
    'مرحباً بوتيك برونز (الرقة)، أود طلب القطع التالية من الحقيبة:',
    ...itemLines,
    `المجموع التقديري: ${formatUSD(total)} (الدفع عند الاستلام)`,
  ];
  if (neighborhood) {
    lines.push(`الحي في الرقة: ${neighborhood.nameAr}`);
  }
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
