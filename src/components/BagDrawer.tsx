import React, { useEffect, useState } from 'react';
import { MapPin, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  PRODUCTS,
  RAQQA_NEIGHBORHOODS,
  STORE_WHATSAPP_DISPLAY,
  STORE_WHATSAPP_NUMBER,
} from '../data/catalog';
import { COPY } from '../data/translations';
import { BagItem, Language } from '../types/store';
import {
  buildBagWhatsAppUrl,
  calculateBagLineSubtotalsUSD,
  calculateBagTotalUSD,
  calculateProductTotalUSD,
  formatUSD,
  isSizeAvailable,
} from '../utils/storeLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BagDrawerProps {
  lang: Language;
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  lang,
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  const t = COPY[lang];
  const [neighborhoodId, setNeighborhoodId] = useState<string>(RAQQA_NEIGHBORHOODS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const syncedItems = items.map((item) => {
    const liveProduct = PRODUCTS.find((p) => p.id === item.product.id) ?? item.product;
    const liveColor =
      liveProduct.colors.find((c) => c.id === item.color.id) ?? item.color;
    return {
      ...item,
      product: liveProduct,
      color: liveColor,
    };
  });

  const availableItems = syncedItems.filter((item) =>
    isSizeAvailable(item.product, item.size),
  );
  const availableLineSubtotals = calculateBagLineSubtotalsUSD(availableItems);
  const lineSubtotalByKey = new Map<string, number>(
    availableItems.map((item, idx) => [item.key, availableLineSubtotals[idx]]),
  );
  const total = calculateBagTotalUSD(availableItems);
  const selectedNeighborhood = RAQQA_NEIGHBORHOODS.find((n) => n.id === neighborhoodId);
  const whatsappUrl = buildBagWhatsAppUrl(
    {
      items: availableItems,
      neighborhood: selectedNeighborhood,
      lang,
    },
    STORE_WHATSAPP_NUMBER,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111111]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      <aside
        className="relative w-full max-w-md h-full bg-[#FAFAFA] border-s border-[#111111]/15 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#111111]/10 bg-white">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#FFD600] text-[#111111] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2 id="bag-drawer-title" className="font-heading font-bold text-lg text-[#111111]">
              {t.bagTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModal}
            className="w-9 h-9 rounded-lg border border-[#111111]/15 flex items-center justify-center text-[#111111] hover:bg-[#FFD600]/25 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {syncedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#FFD600] text-[#111111] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#111111] mb-1.5">
                {t.bagEmptyTitle}
              </h3>
              <p className="text-sm text-[#111111]/70 max-w-xs mb-6">
                {t.bagEmptyDesc}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#FFD600] hover:bg-[#E5C000] text-[#111111] font-heading font-extrabold text-sm transition-colors cursor-pointer"
              >
                {t.bagBrowseBtn}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {syncedItems.map((item) => {
                const itemAvailable = isSizeAvailable(item.product, item.size);
                const name = lang === 'ar' ? item.product.nameAr : item.product.nameEn;
                const colorName = lang === 'ar' ? item.color.nameAr : item.color.nameEn;
                const bundleOffer =
                  lang === 'ar' ? item.product.bundleOfferAr : item.product.bundleOfferEn;
                const thumbSrc = item.color.image || item.product.image;
                const thumbFailed = Boolean(failedImages[thumbSrc]);
                const regularLineUSD = item.product.priceUSD * item.quantity;
                const lineTotalUSD = itemAvailable
                  ? (lineSubtotalByKey.get(item.key) ?? regularLineUSD)
                  : calculateProductTotalUSD(item.product, item.quantity);
                const hasLineBundleSavings = itemAvailable && lineTotalUSD < regularLineUSD;

                return (
                  <div
                    key={item.key}
                    className={`flex gap-3.5 p-3.5 rounded-2xl border ${
                      itemAvailable
                        ? 'bg-white border-[#111111]/10'
                        : 'bg-[#F2F0EC] border-[#111111]/15'
                    }`}
                  >
                    {!thumbFailed ? (
                      <img
                        key={thumbSrc}
                        src={thumbSrc}
                        alt={`${name} — ${colorName}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [thumbSrc]: true }))
                        }
                        className={`w-20 h-20 rounded-xl object-cover shrink-0 bg-[#F2F0EC] ${
                          itemAvailable ? '' : 'opacity-55 grayscale-[45%]'
                        }`}
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-xl shrink-0 bg-[#F2F0EC] border border-[#111111]/10 flex items-center justify-center">
                        <span
                          className="w-7 h-7 rounded-full border border-[#111111]/25"
                          style={{ background: item.color.hex }}
                          aria-hidden="true"
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading font-bold text-sm text-[#111111] truncate">
                          {name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`${t.bagRemoveItem}: ${name}`}
                          className="text-[#111111]/50 hover:text-red-700 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <p className="text-xs text-[#111111]/70">
                          {item.size} · {colorName}
                        </p>
                        {!itemAvailable && (
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#111111] text-[#FFD600]">
                            {t.soldOut}
                          </span>
                        )}
                        {itemAvailable && bundleOffer && (
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#FFD600] text-[#111111]">
                            {bundleOffer}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3">
                        <div className="inline-flex items-center gap-1 rounded-lg border border-[#111111]/15 bg-[#FAFAFA] px-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`${lang === 'ar' ? 'إنقاص كمية' : 'Decrease'} ${name}`}
                            className="w-7 h-7 flex items-center justify-center text-[#111111] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={!itemAvailable}
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`${lang === 'ar' ? 'زيادة كمية' : 'Increase'} ${name}`}
                            className={`w-7 h-7 flex items-center justify-center ${
                              itemAvailable
                                ? 'text-[#111111] cursor-pointer'
                                : 'text-[#111111]/30 cursor-not-allowed'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-baseline gap-1.5">
                          {hasLineBundleSavings && (
                            <span
                              dir="ltr"
                              className="text-xs text-[#111111]/45 line-through tabular-nums"
                            >
                              {formatUSD(regularLineUSD)}
                            </span>
                          )}
                          <span
                            dir="ltr"
                            data-testid={`bag-line-total-${item.key}`}
                            className={`font-heading font-bold text-sm tabular-nums ${
                              itemAvailable ? 'text-[#111111]' : 'text-[#111111]/45 line-through'
                            }`}
                          >
                            {formatUSD(lineTotalUSD)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Neighborhood Picker for combined bag */}
              <div className="pt-2">
                <label
                  htmlFor="bag-neighborhood"
                  className="flex items-center gap-1.5 text-xs font-bold text-[#111111] mb-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#111111]" aria-hidden="true" />
                  <span>{t.selectNeighborhood}</span>
                </label>
                <select
                  id="bag-neighborhood"
                  value={neighborhoodId}
                  onChange={(e) => setNeighborhoodId(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-white border border-[#111111]/15 text-sm text-[#111111]"
                >
                  {RAQQA_NEIGHBORHOODS.map((n) => (
                    <option key={n.id} value={n.id}>
                      {lang === 'ar' ? n.nameAr : n.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {syncedItems.length > 0 && (
          <div className="p-5 border-t border-[#111111]/10 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#111111]/75">{t.bagTotal}</span>
              <span
                dir="ltr"
                data-testid="bag-total"
                className="font-heading font-extrabold text-lg text-[#111111] tabular-nums"
              >
                {formatUSD(total)}
              </span>
            </div>

            <a
              href={availableItems.length > 0 ? whatsappUrl : '#'}
              target={availableItems.length > 0 ? '_blank' : undefined}
              rel={availableItems.length > 0 ? 'noopener noreferrer' : undefined}
              aria-disabled={availableItems.length === 0}
              onClick={(e) => {
                if (availableItems.length === 0) e.preventDefault();
              }}
              className={`w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl font-heading font-bold text-base transition-colors min-h-[48px] ${
                availableItems.length > 0
                  ? 'bg-[#25D366] hover:bg-[#1FC25D] text-[#0B2616]'
                  : 'bg-[#111111]/10 text-[#111111]/45 cursor-not-allowed pointer-events-none'
              }`}
            >
              {availableItems.length > 0 && <WhatsAppIcon className="w-5 h-5" />}
              <span>{availableItems.length > 0 ? t.bagCheckoutWhatsapp : t.soldOut}</span>
            </a>

            <div className="flex items-center justify-between gap-2 text-[11px] text-[#111111]/65 pt-0.5">
              <span>{t.footerHours}</span>
              <span dir="ltr" className="font-semibold tabular-nums">{STORE_WHATSAPP_DISPLAY}</span>
            </div>

            <button
              type="button"
              onClick={onClearBag}
              className="w-full py-2 text-xs font-semibold text-[#111111]/60 hover:text-[#111111] transition-colors cursor-pointer"
            >
              {t.bagClear}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
