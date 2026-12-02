import React, { useState } from 'react';
import { Globe, MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { STORE_WHATSAPP_DISPLAY, STORE_WHATSAPP_NUMBER } from '../data/catalog';
import { COPY } from '../data/translations';
import { CategoryId, Language } from '../types/store';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onSelectCategory: (category: CategoryId) => void;
  bagCount: number;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onSelectCategory,
  bagCount,
  onOpenBag,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = COPY[lang];

  const navItems: { id: CategoryId; label: string }[] = [
    { id: 'cotton', label: t.navCotton },
    { id: 'winter', label: t.navWinter },
    { id: 'offers', label: t.navOffers },
  ];

  const handleNavClick = (category: CategoryId) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#111111]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Prominent Brand Logo & Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] rounded-xl"
        >
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FFD600] border border-[#111111]/20 overflow-hidden shadow-xs shrink-0">
            <img
              src="/assets/aistudio/Bronz_logo_cdc4d7f8.png"
              alt={t.brandName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="font-heading font-extrabold text-lg sm:text-xl text-[#111111] tracking-tight whitespace-nowrap shrink-0">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Category links (desktop) */}
        <nav aria-label={lang === 'ar' ? 'الأقسام' : 'Categories'} className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-semibold text-[#111111]/80 hover:text-[#111111] hover:underline underline-offset-8 decoration-[#FFD600] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language toggle & Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111] hover:bg-[#FFD600]/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <Globe className="w-3.5 h-3.5 text-[#111111]" aria-hidden="true" />
            <span>{t.langToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`${t.bagLabel} (${bagCount})`}
            className="relative inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#111111] text-[#FAFAFA] hover:bg-[#262626] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <ShoppingBag className="w-4 h-4 text-[#FFD600]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.bagLabel}</span>
            <span
              data-testid="bag-count"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-xs font-extrabold rounded-md bg-[#FFD600] text-[#111111] tabular-nums"
            >
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.menuCloseLabel : t.menuOpenLabel}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#111111]/20 text-[#111111] hover:bg-[#FFD600]/25 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Links */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#111111]/10 bg-[#FAFAFA] px-4 py-3 space-y-3">
          <nav className="grid grid-cols-2 gap-2" aria-label={lang === 'ar' ? 'أقسام المتجر' : 'Store categories'}>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-start px-3 py-2.5 rounded-lg text-sm font-semibold text-[#111111] bg-white border border-[#111111]/12 hover:border-[#111111] hover:bg-[#FFD600]/20 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-2.5 border-t border-[#111111]/10 flex flex-col gap-1.5 text-xs text-[#111111]/75">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#111111] shrink-0" aria-hidden="true" />
              <span>{t.footerAddress}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>{t.footerHours}</span>
              <a
                href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#111111] hover:underline"
              >
                <Phone className="w-3 h-3" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">{STORE_WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
