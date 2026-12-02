import React from 'react';
import { CATEGORY_TABS } from '../data/catalog';
import { COPY } from '../data/translations';
import { CategoryId, Language, Product, ProductColor, ProductSize } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  lang: Language;
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  products: Product[];
  onOrderViaWhatsApp: (product: Product, size: ProductSize, color: ProductColor) => void;
  onAddToBag: (product: Product, size: ProductSize, color: ProductColor) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  lang,
  activeCategory,
  onSelectCategory,
  products,
  onOrderViaWhatsApp,
  onAddToBag,
}) => {
  const t = COPY[lang];

  return (
    <section id="catalog" className="py-12 sm:py-16 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#111111] mb-2">
              {t.catalogTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/75">
              {t.catalogSubtitle}
            </p>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#111111]/80 tabular-nums">
            {t.showingCount(products.length)}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'تصنيف المنتجات' : 'Product Categories'}
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  active
                    ? 'bg-[#FFD600] text-[#111111] shadow-xs border border-[#111111]/15'
                    : 'bg-white text-[#111111]/75 border border-[#111111]/15 hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {lang === 'ar' ? tab.labelAr : tab.labelEn}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div
            data-testid="product-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                onOrderViaWhatsApp={onOrderViaWhatsApp}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#111111]/10 bg-white py-12 px-6 text-center">
            <p className="font-heading font-bold text-base text-[#111111] mb-2">
              {lang === 'ar'
                ? 'تتوفر حالياً التشكيلة الشتوية الجديدة في هذا العرض'
                : 'Currently showcasing our new winter loungewear collection'}
            </p>
            <p className="text-sm text-[#111111]/65 mb-5">
              {lang === 'ar'
                ? 'يمكنكِ استعراض جميع الأطقم الشتوية المتوفرة الآن عبر تبويب الكل أو شتوي.'
                : 'Browse all available winter sets using the All or Winter tabs.'}
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="px-5 py-2.5 rounded-xl bg-[#FFD600] hover:bg-[#E5C000] text-[#111111] font-heading font-extrabold text-sm transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'عرض جميع الموديلات' : 'View All Styles'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
