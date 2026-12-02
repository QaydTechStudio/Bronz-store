/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { QuickOrderModal } from './components/QuickOrderModal';
import { TrustStrip } from './components/TrustStrip';
import { PRODUCTS } from './data/catalog';
import {
  BagItem,
  CategoryId,
  Language,
  Product,
  ProductColor,
  ProductSize,
} from './types/store';
import {
  buildBagItemKey,
  calculateBagCount,
  filterProducts,
  isProductOrderable,
  isSizeAvailable,
} from './utils/storeLogic';

const BAG_STORAGE_KEY = 'bronz_raqqa_bag_v2';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BagItem[];
        return parsed.filter((item) =>
          PRODUCTS.some((p) => p.id === item.product?.id),
        );
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [quickOrder, setQuickOrder] = useState<{
    product: Product;
    size: ProductSize;
    color: ProductColor;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCTS, activeCategory),
    [activeCategory],
  );

  const bagCount = useMemo(() => calculateBagCount(bagItems), [bagItems]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleExploreClick = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToBag = (
    product: Product,
    size: ProductSize,
    color: ProductColor,
    quantity = 1,
  ) => {
    if (!isProductOrderable(product) || !isSizeAvailable(product, size)) {
      return;
    }
    const key = buildBagItemKey(product.id, size, color.id);
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { key, product, size, color, quantity }];
    });
  };

  const handleUpdateBagQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveBagItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]"
    >
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        onSelectCategory={setActiveCategory}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        <Hero lang={lang} onExploreClick={handleExploreClick} />
        <TrustStrip lang={lang} />
        <ProductCatalog
          lang={lang}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          products={filteredProducts}
          onOrderViaWhatsApp={(product, size, color) => {
            if (!isProductOrderable(product)) return;
            setQuickOrder({ product, size, color });
          }}
          onAddToBag={(product, size, color) =>
            handleAddToBag(product, size, color, 1)
          }
        />
      </main>

      <Footer lang={lang} />

      <QuickOrderModal
        lang={lang}
        product={quickOrder?.product ?? null}
        initialSize={quickOrder?.size ?? 'M'}
        initialColor={quickOrder?.color ?? PRODUCTS[0].colors[0]}
        onClose={() => setQuickOrder(null)}
        onAddToBag={(product, size, color, quantity) =>
          handleAddToBag(product, size, color, quantity)
        }
      />

      <BagDrawer
        lang={lang}
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateBagQuantity}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
