import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CurrencyCode, Language, Product } from '../types';
import { formatMoney } from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';

interface SpotlightSectionProps {
  product: Product;
  language: Language;
  currency: CurrencyCode;
  onAddToBag: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function SpotlightSection({
  product,
  language,
  currency,
  onAddToBag,
  onViewDetails,
}: SpotlightSectionProps) {
  const t = TRANSLATIONS[language];
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div id="heritage" className="scroll-mt-20">
      {/* Signature Freeze Spotlight */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-16 lg:pt-10 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch bg-[#141414] text-[#FAF9F6] rounded-xl overflow-hidden shadow-[0_24px_48px_-28px_rgba(20,20,20,0.45)]">
          <div className="bg-[#DCE4EC] min-h-[300px] lg:min-h-[460px] overflow-hidden">
            <img
              src={product.image}
              alt={product.name[language]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.06]"
            />
          </div>

          <div className="p-8 sm:p-10 lg:p-14 flex flex-col justify-center">
            <p className="text-xs tracking-[0.12em] uppercase text-[#D9BE7D] font-medium mb-3">
              {t.spotlight.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-white leading-tight mb-4">
              {t.spotlight.title}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#D8D2C6] max-w-lg mb-7">
              {t.spotlight.body}
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-white/15 py-4 mb-7 text-xs">
              <div>
                <p className="text-[#ABA497] mb-1">{t.spotlight.topLabel}</p>
                <p className="font-medium text-white">{product.notes.top[0][language]}</p>
              </div>
              <div>
                <p className="text-[#ABA497] mb-1">{t.spotlight.heartLabel}</p>
                <p className="font-medium text-white">{product.notes.heart[0][language]}</p>
              </div>
              <div>
                <p className="text-[#ABA497] mb-1">{t.spotlight.baseLabel}</p>
                <p className="font-medium text-white">{product.notes.base[0][language]}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onAddToBag(product)}
                className="inline-flex items-center gap-2 bg-[#FAF9F6] text-[#141414] hover:bg-[#D9BE7D] transition-colors px-6 py-3 rounded-md text-sm font-medium tabular-nums whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9BE7D]"
              >
                <span>{t.actions.addToBag}</span>
                <span aria-hidden="true">·</span>
                <span>{formatMoney(product.priceInr, currency, language)}</span>
              </button>

              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F2EC] hover:text-[#D9BE7D] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9BE7D]"
              >
                <span>{t.actions.viewDetails}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* House Heritage Narrative */}
      <section className="bg-[#F3F0EA] border-y border-[#141414]/8 py-16 lg:py-22">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.14em] uppercase text-[#8C6D32] font-medium mb-3">
            {t.heritage.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#141414] text-balance leading-tight mb-5 max-w-2xl mx-auto">
            {t.heritage.title}
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#524E47] max-w-2xl mx-auto mb-12">
            {t.heritage.body}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#141414]/12">
            {t.heritage.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#141414] tabular-nums mb-1">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-[13px] text-[#6B655B]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
