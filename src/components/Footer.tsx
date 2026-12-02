import React from 'react';
import { Clock, Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import {
  STORE_FACEBOOK_URL,
  STORE_INSTAGRAM_HANDLE,
  STORE_INSTAGRAM_URL,
  STORE_WHATSAPP_DISPLAY,
  STORE_WHATSAPP_NUMBER,
} from '../data/catalog';
import { COPY } from '../data/translations';
import { Language } from '../types/store';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
}

const QAYD_STUDIO_WHATSAPP_URL =
  'https://wa.me/963937802565?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B9%D8%AC%D8%A8%D9%86%D9%8A%20%D9%85%D9%88%D9%82%D8%B9%20%D8%A8%D8%B1%D9%88%D9%86%D8%B2%20%D9%88%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AA%D8%B5%D9%85%D9%8A%D9%85%20%D9%85%D9%88%D9%82%D8%B9%20%D9%85%D9%86%20%D9%82%D9%8A%D8%AF%20%D9%84%D9%84%D8%AD%D9%84%D9%88%D9%84%20%D8%A7%D9%84%D8%AA%D9%82%D9%86%D9%8A%D8%A9';

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = COPY[lang];

  const directWhatsappMessage =
    lang === 'ar'
      ? 'مرحباً بوتيك برونز (الرقة)، أود الاستفسار عن موديلات البيجامات المتوفرة.'
      : 'Hello Bronz Boutique (Raqqa), I would like to inquire about available sleepwear.';

  const directWhatsappUrl = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(directWhatsappMessage)}`;

  return (
    <>
      <footer
        id="location-footer"
        className="bg-[#111111] text-[#FAFAFA] pt-12 pb-24 md:pb-10 border-t border-[#111111]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FAFAFA]/15">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3.5 mb-4">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FFD600] border-2 border-[#FFD600] overflow-hidden shadow-sm shrink-0">
                  <img
                    src="/assets/aistudio/Bronz_logo_cdc4d7f8.png"
                    alt={t.brandName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </span>
                <div>
                  <span className="font-heading font-extrabold text-xl text-[#FAFAFA] block">
                    {t.brandName}
                  </span>
                  <span className="text-xs font-semibold text-[#FFD600]">{t.brandTagline}</span>
                </div>
              </div>
              <p className="text-sm text-[#FAFAFA]/75 leading-relaxed max-w-xs">
                {lang === 'ar'
                  ? 'وجهتك الأولى في الرقة للبيجامات النسائية المريحة، أطقم الستان الناعمة، وتشكيلات النوم الشتوية.'
                  : 'Your Raqqa destination for soft cotton pajamas, silk-touch satin sets, and cozy winter loungewear.'}
              </p>
            </div>

            {/* Address & Working Hours */}
            <div className="md:col-span-4 space-y-4">
              <div>
                <h3 className="flex items-center gap-2 font-heading font-bold text-sm text-[#FFD600] mb-1.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{t.footerLocationTitle}</span>
                </h3>
                <p className="text-sm text-[#FAFAFA]/85 leading-relaxed">
                  {t.footerAddress}
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-heading font-bold text-sm text-[#FFD600] mb-1.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>{t.footerHoursTitle}</span>
                </h3>
                <p className="text-sm text-[#FAFAFA]/85">{t.footerHours}</p>
              </div>
            </div>

            {/* Direct WhatsApp & Socials */}
            <div className="md:col-span-4 space-y-4">
              <div>
                <h3 className="font-heading font-bold text-sm text-[#FFD600] mb-2.5">
                  {t.footerDirectTitle}
                </h3>
                <div className="flex flex-col items-start gap-2.5">
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FC25D] text-[#0B2616] font-heading font-bold text-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{t.footerDirectBtn}</span>
                  </a>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FAFAFA]/85 hover:text-[#FFD600] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FFD600]" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">{STORE_WHATSAPP_DISPLAY}</span>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-sm text-[#FAFAFA]/85 mb-2">
                  {t.footerSocialTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={STORE_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${STORE_INSTAGRAM_HANDLE}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FAFAFA]/10 hover:bg-[#FFD600] hover:text-[#111111] text-xs font-semibold text-[#FAFAFA] transition-colors group"
                  >
                    <Instagram className="w-4 h-4 text-[#FFD600] group-hover:text-[#111111]" aria-hidden="true" />
                    <span>Instagram</span>
                    <span dir="ltr" className="text-[11px] opacity-80">{STORE_INSTAGRAM_HANDLE}</span>
                  </a>
                  <a
                    href={STORE_FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FAFAFA]/10 hover:bg-[#FFD600] hover:text-[#111111] text-xs font-semibold text-[#FAFAFA] transition-colors group"
                  >
                    <Facebook className="w-4 h-4 text-[#FFD600] group-hover:text-[#111111]" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 px-4 sm:px-0 text-center flex flex-col items-center justify-center gap-2 text-xs text-[#FAFAFA]/60">
            <p className="leading-relaxed">
              <span>{t.footerRightsPrefix} </span>
              <a
                href={QAYD_STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 px-1.5 rounded text-[#FAFAFA]/75 hover:text-[#FFD600] hover:underline underline-offset-4 decoration-[#FFD600]/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
              >
                {t.footerRightsBrand}
              </a>
            </p>
            <p className="text-[#FAFAFA]/50 leading-relaxed">
              <span>{t.footerCreditPrefix} </span>
              <a
                href={QAYD_STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 px-1.5 rounded text-[#FAFAFA]/70 hover:text-[#FFD600] hover:underline underline-offset-4 decoration-[#FFD600]/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
              >
                {t.footerCreditBrand}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button in Bottom Corner */}
      <a
        href={directWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingWhatsappLabel}
        title={t.floatingWhatsappLabel}
        className="fixed bottom-4 end-4 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1FC25D] text-[#0B2616] shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
    </>
  );
};
