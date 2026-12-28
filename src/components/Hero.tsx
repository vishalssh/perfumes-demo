import { ArrowRight, ArrowLeft } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface HeroProps {
  language: Language;
  onExplore: () => void;
  onDiscoverFreeze: () => void;
}

export function Hero({ language, onExplore, onDiscoverFreeze }: HeroProps) {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative w-full min-h-[540px] lg:min-h-[620px] bg-[#0F0F0F] overflow-hidden flex items-center"
    >
      {/* Background campaign photo — mirrors smoothly in RTL so bottles balance opposite copy */}
      <img
        src={HERO_CAMPAIGN_IMAGE}
        alt={
          isRtl
            ? 'زجاجتا عطر فاخرتان من ريفز بارفيومز بلون أزرق عميق وعنبر قرمزي مع أغطية ذهبية'
            : 'Two sculptural RiiFFS Parfums extrait flacons in deep sapphire and crimson amber with brushed gold caps'
        }
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-[24%_50%] transition-transform duration-500 ${
          isRtl ? '-scale-x-100' : ''
        }`}
      />

      {/* Measured contrast scrim for 4.5:1+ legibility on copy side (left in RTL, right in LTR) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          isRtl
            ? 'bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/68 to-[#0B0B0B]/15'
            : 'bg-gradient-to-r from-[#0B0B0B]/15 via-[#0B0B0B]/58 to-[#0B0B0B]/92'
        }`}
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/55 to-[#0B0B0B]/30"
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 flex justify-end">
        <div className="max-w-xl text-start">
          <p className="text-xs sm:text-[13px] tracking-[0.14em] uppercase text-[#D9BE7D] mb-4 font-medium">
            {t.hero.kicker}
          </p>
          <h1
            className={`font-display text-4xl sm:text-5xl lg:text-[58px] font-medium text-[#FAF9F6] text-balance tracking-[-0.01em] mb-5 ${
              isRtl ? 'leading-[1.35]' : 'leading-[1.08]'
            }`}
          >
            {t.hero.title}
          </h1>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#E3DDD2] max-w-lg mb-8">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2.5 bg-[#FAF9F6] text-[#141414] hover:bg-[#D9BE7D] transition-colors px-6 py-3 rounded-md text-sm font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9BE7D]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDiscoverFreeze}
              className="inline-flex items-center text-sm font-medium text-[#F5F2EC] hover:text-[#D9BE7D] transition-colors border-b border-white/40 hover:border-[#D9BE7D] pb-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9BE7D]"
            >
              {t.hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
