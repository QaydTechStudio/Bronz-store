import React, { useEffect, useState } from 'react';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import { COPY } from '../data/translations';
import { Language, Product, ProductColor, ProductSize } from '../types/store';
import {
  formatUSD,
  getFirstAvailableSize,
  isProductOrderable,
  isSizeAvailable,
} from '../utils/storeLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onOrderViaWhatsApp: (product: Product, size: ProductSize, color: ProductColor) => void;
  onAddToBag: (product: Product, size: ProductSize, color: ProductColor) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  onOrderViaWhatsApp,
  onAddToBag,
}) => {
  const t = COPY[lang];
  const available = isProductOrderable(product);
  const firstAvailableSize = getFirstAvailableSize(product);

  const [selectedSize, setSelectedSize] = useState<ProductSize>(() => {
    if (product.sizes.includes('M') && isSizeAvailable(product, 'M')) {
      return 'M';
    }
    return firstAvailableSize ?? product.sizes[0];
  });
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [justAdded, setJustAdded] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const activeImage = selectedColor.image || product.image;
  const imgError = failedImageSrc === activeImage;

  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setFailedImageSrc(null);
  }, [product.id]);

  useEffect(() => {
    if (!isSizeAvailable(product, selectedSize) && firstAvailableSize) {
      setSelectedSize(firstAvailableSize);
    }
  }, [product, selectedSize, firstAvailableSize]);

  const title = lang === 'ar' ? product.nameAr : product.nameEn;
  const fabric = lang === 'ar' ? product.fabricAr : product.fabricEn;
  const description = lang === 'ar' ? product.descriptionAr : product.descriptionEn;
  const offerTag = lang === 'ar' ? product.offerTagAr : product.offerTagEn;
  const bundleOffer = lang === 'ar' ? product.bundleOfferAr : product.bundleOfferEn;
  const colorName = lang === 'ar' ? selectedColor.nameAr : selectedColor.nameEn;

  const handleBagAdd = () => {
    if (!available || !isSizeAvailable(product, selectedSize)) return;
    onAddToBag(product, selectedSize, selectedColor);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group flex flex-col rounded-2xl bg-white border border-[#111111]/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Image Container (1:1 square so full outfits & Bronz tags stay crisp and uncropped) */}
      <div className="relative aspect-square w-full bg-[#F2F0EC] overflow-hidden">
        {!imgError ? (
          <img
            key={activeImage}
            src={activeImage}
            alt={`${lang === 'ar' ? product.altAr : product.altEn} — ${colorName}`}
            referrerPolicy="no-referrer"
            onError={() => setFailedImageSrc(activeImage)}
            className={`w-full h-full object-cover transition-transform duration-300 ${
              available ? 'group-hover:scale-[1.03]' : 'opacity-60 grayscale-[45%]'
            }`}
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F2EE] to-[#EAE8E1] ${
              available ? '' : 'opacity-60 grayscale-[45%]'
            }`}
          >
            <span
              className="w-10 h-10 rounded-full border-2 border-[#111111]/25 mb-2.5 shadow-xs"
              style={{ background: selectedColor.hex }}
              aria-hidden="true"
            />
            <Sparkles className="w-5 h-5 text-[#111111]/70 mb-1.5" aria-hidden="true" />
            <span className="font-heading font-bold text-sm text-[#111111]">{title}</span>
            <span className="text-xs font-semibold text-[#111111]/70 mt-1">{colorName}</span>
          </div>
        )}

        {!available && (
          <div
            data-testid={`sold-out-badge-${product.id}`}
            className="absolute top-3 start-3 z-10 px-3 py-1.5 rounded-lg bg-[#111111] text-[#FFD600] border border-[#FFD600]/40 font-heading font-extrabold text-xs shadow-md"
          >
            {t.soldOut}
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Fabric metadata + optional offer/sold-out label */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-1.5">
          <span className="text-[#111111]/70">{fabric}</span>
          {!available ? (
            <>
              <span className="text-[#111111]/30" aria-hidden="true">·</span>
              <span className="text-[#111111] font-extrabold bg-[#111111]/10 px-2 py-0.5 rounded">
                {t.outOfStock}
              </span>
            </>
          ) : (
            product.isOffer &&
            offerTag && (
              <>
                <span className="text-[#111111]/30" aria-hidden="true">·</span>
                <span className="text-[#111111] font-extrabold bg-[#FFD600] px-2 py-0.5 rounded">
                  {offerTag}
                </span>
              </>
            )
          )}
        </div>

        {/* Product Name */}
        <h3 className="font-heading font-bold text-lg text-[#111111] mb-1.5 leading-snug">
          {title}
        </h3>

        <p className="text-sm text-[#111111]/70 leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Interactive Color Swatches */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.selectColor}>
            {product.colors.map((color) => {
              const active = color.id === selectedColor.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  disabled={!available}
                  onClick={() => setSelectedColor(color)}
                  aria-label={lang === 'ar' ? color.nameAr : color.nameEn}
                  aria-pressed={active}
                  title={lang === 'ar' ? color.nameAr : color.nameEn}
                  className={`w-6 h-6 rounded-full border transition-transform ${
                    !available
                      ? 'opacity-45 cursor-not-allowed border-[#111111]/20'
                      : active
                        ? 'border-[#111111] ring-2 ring-[#FFD600] ring-offset-1 scale-105 cursor-pointer'
                        : 'border-[#111111]/25 hover:scale-105 cursor-pointer'
                  }`}
                  style={{ background: color.hex }}
                />
              );
            })}
          </div>
          <span
            data-testid={`selected-color-label-${product.id}`}
            className="text-xs font-medium text-[#111111]/70 truncate"
          >
            {colorName}
          </span>
        </div>

        {/* Available Sizes */}
        <div className="mb-4">
          <span className="block text-xs text-[#111111]/65 mb-1.5">{t.sizesLabel}</span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.sizesLabel}>
            {product.sizes.map((size) => {
              const sizeAvailable = isSizeAvailable(product, size);
              const active = sizeAvailable && size === selectedSize;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={!sizeAvailable}
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={active}
                  aria-disabled={!sizeAvailable}
                  title={!sizeAvailable ? t.outOfStock : size}
                  className={`min-w-[38px] h-8 px-2 text-xs font-bold rounded-md border transition-colors tabular-nums ${
                    !sizeAvailable
                      ? 'bg-[#F2F0EC] text-[#111111]/35 border-[#111111]/10 line-through cursor-not-allowed'
                      : active
                        ? 'bg-[#111111] text-[#FAFAFA] border-[#111111] cursor-pointer'
                        : 'bg-[#FAFAFA] text-[#111111]/80 border-[#111111]/15 hover:border-[#111111] cursor-pointer'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Row */}
        <div className="mt-auto pt-3 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-baseline gap-2">
            <span
              dir="ltr"
              className={`font-heading font-extrabold text-xl tabular-nums ${
                available ? 'text-[#111111]' : 'text-[#111111]/45'
              }`}
            >
              {formatUSD(product.priceUSD)}
            </span>
            {product.originalPriceUSD && (
              <span dir="ltr" className="text-xs text-[#111111]/45 line-through tabular-nums">
                {formatUSD(product.originalPriceUSD)}
              </span>
            )}
          </div>

          {bundleOffer && (
            <span
              data-testid={`bundle-note-${product.id}`}
              className="px-2.5 py-1 rounded-md bg-[#FFD600] text-[#111111] font-heading font-extrabold text-xs"
            >
              {bundleOffer}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!available}
            onClick={() => onOrderViaWhatsApp(product, selectedSize, selectedColor)}
            className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-heading font-bold text-sm transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
              available
                ? 'bg-[#25D366] hover:bg-[#1FC25D] text-[#0B2616] cursor-pointer'
                : 'bg-[#111111]/10 text-[#111111]/45 cursor-not-allowed'
            }`}
          >
            {available && <WhatsAppIcon className="w-4 h-4 shrink-0" />}
            <span>{available ? t.orderWhatsapp : t.soldOut}</span>
          </button>

          <button
            type="button"
            disabled={!available}
            onClick={handleBagAdd}
            aria-label={`${t.addToBag} — ${title}`}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-bold transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
              !available
                ? 'bg-[#F2F0EC] border-[#111111]/10 text-[#111111]/35 cursor-not-allowed'
                : justAdded
                  ? 'bg-[#FFD600] border-[#111111] text-[#111111] cursor-pointer'
                  : 'bg-[#FAFAFA] border-[#111111]/15 text-[#111111] hover:border-[#111111] hover:bg-[#FFD600]/20 cursor-pointer'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 text-[#111111]" aria-hidden="true" />
                <span>{t.addedFeedback}</span>
              </>
            ) : (
              <>
                <ShoppingBag
                  className={`w-4 h-4 ${available ? 'text-[#111111]' : 'text-[#111111]/35'}`}
                  aria-hidden="true"
                />
                <span className="sr-only sm:not-sr-only">{t.addToBag}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
