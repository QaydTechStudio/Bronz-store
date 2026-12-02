import React from 'react';
import { Banknote, Feather, Truck } from 'lucide-react';
import { COPY } from '../data/translations';
import { Language } from '../types/store';

interface TrustStripProps {
  lang: Language;
}

export const TrustStrip: React.FC<TrustStripProps> = ({ lang }) => {
  const t = COPY[lang];

  const items = [
    {
      id: 'fabrics',
      icon: Feather,
      title: t.trust1Title,
      desc: t.trust1Desc,
    },
    {
      id: 'delivery',
      icon: Truck,
      title: t.trust2Title,
      desc: t.trust2Desc,
    },
    {
      id: 'cod',
      icon: Banknote,
      title: t.trust3Title,
      desc: t.trust3Desc,
    },
  ];

  return (
    <section
      aria-label={t.trustTitle}
      className="bg-[#F3F2EE] border-b border-[#111111]/10 py-10 sm:py-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#111111]/10"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFD600] text-[#111111] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-base sm:text-lg text-[#111111] mb-1.5">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#111111]/75">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
