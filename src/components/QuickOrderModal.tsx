import React, { useEffect, useState } from 'react';
import { MapPin, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  RAQQA_NEIGHBORHOODS,
  STORE_WHATSAPP_DISPLAY,
  STORE_WHATSAPP_NUMBER,
} from '../data/catalog';
import { COPY } from '../data/translations';
import { Language, Product, ProductColor, ProductSize } from '../types/store';
import {
  buildQuickOrderMessage,
  buildQuickOrderWhatsAppUrl,
  calculateProductTotalUSD,
  formatUSD,
  getFirstAvailableSize,
  isProductOrderable,
  isSizeAvailable,
} from '../utils/storeLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuickOrderModalProps {
  lang: Language;
  product: Product | null;
  initialSize: ProductSize;
  initialColor: ProductColor;
  onClose: () => void;
  onAddToBag: (product: Product, size: ProductSize, color: ProductColor, quantity: number) => void;
}

export const QuickOrderModal: React.FC<QuickOrderModalProps> = ({
  lang,
  product,
  initialSize,
  initialColor,
  onClose,
  onAddToBag,
}) => {
  const t = COPY[lang];
  const [size, setSize] = useState<ProductSize>(initialSize);
  const [color, setColor] = useState<ProductColor>(initialColor);
  const [neighborhoodId, setNeighborhoodId] = useState<string>(RAQQA_NEIGHBORHOODS[0].id);
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      const nextSize = isSizeAvailable(product, initialSize)
        ? initialSize
        : (getFirstAvailableSize(product) ?? initialSize);
      setSize(nextSize);
      setColor(initialColor);
      setQuantity(1);
      setValidationError('');
      setFailedImageSrc(null);
    }
  }, [product, initialSize, initialColor]);

  const activeImage = product ? (color.image || product.image) : '';
  const imgError = failedImageSrc === activeImage;

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const orderable = isProductOrderable(product);
  const selectedSizeAvailable = isSizeAvailable(product, size);
  const canOrder = orderable && selectedSizeAvailable;
  const hasSoldOutSizes = Boolean(product.soldOutSizes && product.soldOutSizes.length > 0);
  const selectedNeighborhood = RAQQA_NEIGHBORHOODS.find((n) => n.id === neighborhoodId);
  const productTitle = lang === 'ar' ? product.nameAr : product.nameEn;
  const bundleOffer = lang === 'ar' ? product.bundleOfferAr : product.bundleOfferEn;
  const totalPrice = calculateProductTotalUSD(product, quantity);
  const regularTotal = product.priceUSD * quantity;
  const hasBundleSavings = totalPrice < regularTotal;

  const previewMessage = selectedNeighborhood
    ? buildQuickOrderMessage({
        product,
        size,
        color,
        quantity,
        neighborhood: selectedNeighborhood,
        customerName,
        notes,
        lang,
      })
    : '';

  const whatsappUrl =
    canOrder && selectedNeighborhood
      ? buildQuickOrderWhatsAppUrl(
          {
            product,
            size,
            color,
            quantity,
            neighborhood: selectedNeighborhood,
            customerName,
            notes,
            lang,
          },
          STORE_WHATSAPP_NUMBER,
        )
      : '#';

  const handleSubmitClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canOrder) {
      e.preventDefault();
      setValidationError(t.soldOutNotice);
      return;
    }
    if (!selectedNeighborhood) {
      e.preventDefault();
      setValidationError(t.validationMissingNeighborhood);
    } else {
      setValidationError('');
    }
  };

  const handleAddToBagAndClose = () => {
    if (!canOrder) return;
    onAddToBag(product, size, color, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-order-title"
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAFAFA] border border-[#111111]/15 shadow-2xl p-4 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#111111]/10">
          <div>
            <h2 id="quick-order-title" className="font-heading font-bold text-lg sm:text-xl text-[#111111]">
              {t.modalTitle}
            </h2>
            <p className="text-xs text-[#111111]/70 mt-0.5">{t.modalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModal}
            className="w-9 h-9 rounded-lg border border-[#111111]/15 flex items-center justify-center text-[#111111] hover:bg-[#FFD600]/25 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Product Summary Strip */}
        <div className="flex items-center gap-3.5 py-3 border-b border-[#111111]/10">
          {!imgError ? (
            <img
              key={activeImage}
              src={activeImage}
              alt={`${productTitle} — ${lang === 'ar' ? color.nameAr : color.nameEn}`}
              referrerPolicy="no-referrer"
              onError={() => setFailedImageSrc(activeImage)}
              className="w-16 h-16 rounded-xl object-cover border border-[#111111]/10 shrink-0 bg-[#F2F0EC]"
            />
          ) : (
            <div className="w-16 h-16 rounded-xl border border-[#111111]/15 bg-[#F2F0EC] flex items-center justify-center shrink-0">
              <span
                className="w-7 h-7 rounded-full border border-[#111111]/25"
                style={{ background: color.hex }}
                aria-hidden="true"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="font-heading font-bold text-base text-[#111111] truncate">
              {productTitle}
            </h3>
            <p className="text-xs text-[#111111]/65 font-medium">
              {lang === 'ar' ? product.fabricAr : product.fabricEn}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span
                dir="ltr"
                data-testid="modal-total-price"
                className="font-heading font-extrabold text-base text-[#111111] tabular-nums"
              >
                {formatUSD(totalPrice)}
              </span>
              {hasBundleSavings && (
                <span dir="ltr" className="text-xs text-[#111111]/45 line-through tabular-nums">
                  {formatUSD(regularTotal)}
                </span>
              )}
              {bundleOffer && (
                <span
                  data-testid="modal-bundle-offer"
                  className="px-2 py-0.5 rounded bg-[#FFD600] text-[#111111] font-heading font-extrabold text-[11px]"
                >
                  {bundleOffer}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Form Controls */}
        <div className="space-y-3 py-3">
          {/* Size Selection */}
          <div>
            <span className="block text-xs sm:text-sm font-bold text-[#111111] mb-1.5">{t.selectSize}</span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const sizeAvailable = isSizeAvailable(product, s);
                const active = sizeAvailable && s === size;
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={!sizeAvailable}
                    onClick={() => setSize(s)}
                    aria-pressed={active}
                    aria-disabled={!sizeAvailable}
                    title={!sizeAvailable ? t.outOfStock : s}
                    className={`min-w-[42px] h-9 px-3 rounded-lg text-xs sm:text-sm font-bold border transition-colors tabular-nums ${
                      !sizeAvailable
                        ? 'bg-[#F2F0EC] text-[#111111]/35 border-[#111111]/10 line-through cursor-not-allowed'
                        : active
                          ? 'bg-[#111111] text-[#FAFAFA] border-[#111111] cursor-pointer'
                          : 'bg-white text-[#111111] border-[#111111]/15 hover:border-[#111111] cursor-pointer'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            {product.inStock && hasSoldOutSizes && (
              <p className="text-[11px] text-[#111111]/60 mt-1.5">{t.sizeSoldOutNote}</p>
            )}
            {!orderable && (
              <p className="text-xs font-bold text-[#111111] bg-[#FFD600]/35 border border-[#111111]/20 rounded-lg px-2.5 py-1.5 mt-2">
                {t.soldOutNotice}
              </p>
            )}
          </div>

          {/* Color Selection */}
          <div>
            <span className="block text-xs sm:text-sm font-bold text-[#111111] mb-1.5">
              {t.selectColor}:{' '}
              <span className="font-normal text-[#111111]/70">
                {lang === 'ar' ? color.nameAr : color.nameEn}
              </span>
            </span>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => {
                const active = c.id === color.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFD600]/35 border-[#111111] text-[#111111]'
                        : 'bg-white border-[#111111]/15 text-[#111111]/80 hover:border-[#111111]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#111111]/25 shrink-0"
                      style={{ background: c.hex }}
                      aria-hidden="true"
                    />
                    <span>{lang === 'ar' ? c.nameAr : c.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Raqqa Neighborhood & Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="raqqa-neighborhood"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#111111] mb-1"
              >
                <MapPin className="w-3.5 h-3.5 text-[#111111]" aria-hidden="true" />
                <span>{t.selectNeighborhood}</span>
              </label>
              <select
                id="raqqa-neighborhood"
                value={neighborhoodId}
                onChange={(e) => {
                  setNeighborhoodId(e.target.value);
                  setValidationError('');
                }}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
              >
                <option value="">{t.chooseNeighborhoodPlaceholder}</option>
                {RAQQA_NEIGHBORHOODS.map((n) => (
                  <option key={n.id} value={n.id}>
                    {lang === 'ar'
                      ? `${n.nameAr} (${n.deliveryFeeLabelAr})`
                      : `${n.nameEn} (${n.deliveryFeeLabelEn})`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs sm:text-sm font-bold text-[#111111] mb-1">
                {t.quantityLabel}
              </span>
              <div className="flex items-center justify-between h-10 px-2 rounded-xl bg-white border border-[#111111]/20">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#111111] hover:bg-[#FAFAFA] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-heading font-bold text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#111111] hover:bg-[#FAFAFA] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {validationError && (
            <p role="alert" className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {validationError}
            </p>
          )}

          {/* Optional Customer Name & Landmark Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="customer-name" className="block text-xs font-bold text-[#111111]/80 mb-1">
                {t.customerNameLabel}
              </label>
              <input
                id="customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.customerNamePlaceholder}
                className="w-full h-9 px-3 rounded-xl bg-white border border-[#111111]/15 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111]"
              />
            </div>
            <div>
              <label htmlFor="address-notes" className="block text-xs font-bold text-[#111111]/80 mb-1">
                {t.notesLabel}
              </label>
              <input
                id="address-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.notesPlaceholder}
                className="w-full h-9 px-3 rounded-xl bg-white border border-[#111111]/15 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:border-[#111111]"
              />
            </div>
          </div>

          {/* Live WhatsApp Message Preview */}
          {previewMessage && (
            <div className="rounded-xl bg-white border border-[#111111]/10 p-2.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold text-[#111111]/75">
                  {t.orderPreviewLabel}
                </span>
                <span dir="ltr" className="text-[11px] font-semibold text-[#111111]/65 tabular-nums">
                  {STORE_WHATSAPP_DISPLAY}
                </span>
              </div>
              <pre
                data-testid="whatsapp-preview"
                className="whitespace-pre-wrap font-body text-[11px] leading-relaxed text-[#111111]/85 max-h-28 overflow-y-auto"
              >
                {previewMessage}
              </pre>
            </div>
          )}
        </div>

        {/* Footer CTAs */}
        <div className="pt-3 border-t border-[#111111]/10 flex flex-col gap-2">
          <a
            href={whatsappUrl}
            target={canOrder ? '_blank' : undefined}
            rel={canOrder ? 'noopener noreferrer' : undefined}
            onClick={handleSubmitClick}
            aria-disabled={!canOrder}
            data-testid="modal-whatsapp-link"
            className={`w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl font-heading font-bold text-base transition-colors min-h-[46px] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
              canOrder
                ? 'bg-[#25D366] hover:bg-[#1FC25D] text-[#0B2616]'
                : 'bg-[#111111]/10 text-[#111111]/45 cursor-not-allowed pointer-events-none'
            }`}
          >
            {canOrder && <WhatsAppIcon className="w-5 h-5" />}
            <span>{canOrder ? t.sendViaWhatsapp : t.soldOut}</span>
          </a>

          <button
            type="button"
            disabled={!canOrder}
            onClick={handleAddToBagAndClose}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-colors min-h-[38px] ${
              canOrder
                ? 'border-[#111111]/20 bg-[#FFD600] hover:bg-[#E5C000] text-[#111111] cursor-pointer'
                : 'border-[#111111]/10 bg-[#F2F0EC] text-[#111111]/40 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className={`w-4 h-4 ${canOrder ? 'text-[#111111]' : 'text-[#111111]/40'}`} aria-hidden="true" />
            <span>{t.addToBagInstead}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
