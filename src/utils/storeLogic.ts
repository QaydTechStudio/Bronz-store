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
    return products.filter((p) => Boolean(p.isOffer || p.offerTagAr));
  }
  if (category === 'plus') {
    return products.filter(
      (p) =>
        p.category === 'plus' ||
        Boolean(p.isPlusSizeFriendly) ||
        p.sizes.some((s) => ['2XL', '3XL', '4XL', '5XL', 'XXL'].includes(s)),
    );
  }
  return products.filter((p) => p.category === category);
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
  const offerNote = lang === 'ar' ? product.offerTagAr : product.offerTagEn;
  const productNote = lang === 'ar' ? product.noteAr : product.noteEn;

  if (lang === 'en') {
    const lines = [
      'Hello Bronz Boutique (Raqqa), I would like to order:',
      `• Item: ${product.nameEn}`,
      `• Fabric: ${product.fabricEn}`,
      `• Size: ${size}`,
      `• Color: ${color.nameEn}`,
      `• Quantity: ${quantity}`,
    ];
    if (productNote) {
      lines.push(`• ${productNote}`);
    }
    if (offerNote) {
      lines.push(`• Offer: ${offerNote}`);
    }
    lines.push('• Payment: Cash on Delivery');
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
  ];
  if (productNote) {
    lines.push(`• ${productNote}`);
  }
  if (offerNote) {
    lines.push(`• العرض: ${offerNote}`);
  }
  lines.push('• طريقة الدفع: الدفع عند الاستلام');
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
  const totalCount = calculateBagCount(items);

  if (lang === 'en') {
    const itemLines = items.map((item, idx) => {
      const offer = item.product.offerTagEn ? ` [${item.product.offerTagEn}]` : '';
      return `${idx + 1}. ${item.product.nameEn} (${item.size}, ${item.color.nameEn}) × ${item.quantity}${offer}`;
    });
    const lines = [
      'Hello Bronz Boutique (Raqqa), here is my order bag:',
      ...itemLines,
      `Total Items: ${totalCount} (Cash on Delivery)`,
    ];
    if (neighborhood) {
      lines.push(`Raqqa Neighborhood: ${neighborhood.nameEn}`);
    }
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const itemLines = items.map((item, idx) => {
    const offer = item.product.offerTagAr ? ` [${item.product.offerTagAr}]` : '';
    return `${idx + 1}. ${item.product.nameAr} (مقاس ${item.size}، لون ${item.color.nameAr}) × ${item.quantity}${offer}`;
  });
  const lines = [
    'مرحباً بوتيك برونز (الرقة)، أود طلب القطع التالية من الحقيبة:',
    ...itemLines,
    `إجمالي القطع: ${totalCount} (الدفع عند الاستلام)`,
  ];
  if (neighborhood) {
    lines.push(`الحي في الرقة: ${neighborhood.nameAr}`);
  }
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
