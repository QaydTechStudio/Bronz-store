export type Language = 'ar' | 'en';

export type CategoryId = 'all' | 'cotton' | 'winter' | 'plus' | 'offers';

export type ProductSize =
  | 'S'
  | 'M'
  | 'L'
  | 'XL'
  | '2XL'
  | '3XL'
  | '4XL'
  | '5XL'
  | 'XXL'
  | '40'
  | '41'
  | '42'
  | '43'
  | '44'
  | '45'
  | '46';

export interface ProductColor {
  id: string;
  nameAr: string;
  nameEn: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  fabricAr: string;
  fabricEn: string;
  descriptionAr: string;
  descriptionEn: string;
  noteAr?: string;
  noteEn?: string;
  category: Exclude<CategoryId, 'all' | 'offers'>;
  isPlusSizeFriendly?: boolean;
  isOffer?: boolean;
  offerTagAr?: string;
  offerTagEn?: string;
  bundleOfferAr?: string;
  bundleOfferEn?: string;
  bundlePairPriceUSD?: number;
  price?: number;
  priceUSD?: number;
  originalPriceUSD?: number;
  sizes: ProductSize[];
  inStock: boolean;
  soldOutSizes?: string[];
  colors: ProductColor[];
  image: string;
  altAr: string;
  altEn: string;
}

export interface RaqqaNeighborhood {
  id: string;
  nameAr: string;
  nameEn: string;
  deliveryFeeLabelAr: string;
  deliveryFeeLabelEn: string;
}

export interface BagItem {
  key: string;
  product: Product;
  size: ProductSize;
  color: ProductColor;
  quantity: number;
}
