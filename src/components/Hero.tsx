import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { COPY } from '../data/translations';
import { Language } from '../types/store';

interface HeroProps {
  lang: Language;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onExploreClick }) => {
  const t = COPY[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#111111]/10 bg-[#FAFAFA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="inline-flex items-center self-start text-xs sm:text-sm font-bold text-[#111111] bg-[#FFD600]/30 px-2.5 py-1 rounded-md tracking-wide mb-3">
              {t.heroEyebrow}
            </p>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.28] text-[#111111] mb-5">
              {t.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#111111]/75 max-w-xl mb-7">
              {t.heroSubtext}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FFD600] hover:bg-[#E5C000] text-[#111111] font-heading font-extrabold text-base transition-colors shadow-sm cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>{t.heroCta}</span>
                <ArrowDown className="w-4 h-4 text-[#111111]" aria-hidden="true" />
              </button>

              <a
                href="#location-footer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111]/85 hover:text-[#111111] underline underline-offset-4 decoration-[#FFD600] decoration-2 py-2 px-1"
              >
                <span>{lang === 'ar' ? 'عنوان المتجر في الرقة' : 'Raqqa Boutique Location'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#111111]/10">
              <p className="text-xs sm:text-sm text-[#111111]/70 font-medium">
                {t.heroDeliveryNote}
              </p>
            </div>
          </div>

          {/* Editorial Lifestyle Image Column */}
          <div className="lg:col-span-6 flex items-center">
            <div className="relative w-full max-w-[500px] mx-auto lg:ms-auto rounded-2xl overflow-hidden border border-[#111111]/10 bg-[#F2F0EC] aspect-square shadow-sm">
              <img
                src="/assets/aistudio/1_3303c686.jpg"
                alt={
                  lang === 'ar'
                    ? 'تشكيلة برونز الشتوية النسائية الأحدث في الرقة'
                    : 'Bronz women cozy winter loungewear collection showcase'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
