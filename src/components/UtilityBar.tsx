import { CurrencyCode, Language } from '../types';
import { CURRENCIES, CURRENCY_ORDER, FREE_SHIPPING_THRESHOLD_INR, formatMoney } from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';
import { Globe } from 'lucide-react';

interface UtilityBarProps {
  language: Language;
  currency: CurrencyCode;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export function UtilityBar({
  language,
  currency,
  onLanguageChange,
  onCurrencyChange,
}: UtilityBarProps) {
  const t = TRANSLATIONS[language];
  const thresholdLabel = formatMoney(FREE_SHIPPING_THRESHOLD_INR, currency, language);

  return (
    <div className="bg-[#141414] text-[#F5F2EC] border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-9 sm:h-10 flex items-center justify-between gap-4 text-xs">
        <p className="hidden sm:block truncate text-[#D8D2C6] tracking-[0.01em]">
          {t.utilityNotice} <span className="text-white font-medium tabular-nums">{thresholdLabel}</span>
        </p>

        <div className="flex items-center gap-3 sm:gap-4 ms-auto w-full sm:w-auto justify-between sm:justify-end">
          {/* Language Toggle: English / Arabic */}
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center bg-white/10 rounded-md p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C9A962] ${
                language === 'en'
                  ? 'bg-[#F5F2EC] text-[#141414]'
                  : 'text-[#D8D2C6] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              aria-pressed={language === 'ar'}
              className={`px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C9A962] ${
                language === 'ar'
                  ? 'bg-[#F5F2EC] text-[#141414]'
                  : 'text-[#D8D2C6] hover:text-white'
              }`}
            >
              العربية
            </button>
          </div>

          {/* Currency Selector */}
          <label className="inline-flex items-center gap-1.5 text-[#D8D2C6] shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#C9A962] shrink-0" aria-hidden="true" />
            <span className="sr-only">{t.currencyLabel}</span>
            <select
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              aria-label={t.currencyLabel}
              className="bg-transparent text-[#F5F2EC] text-[11px] font-medium pe-1 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C9A962] rounded"
            >
              {CURRENCY_ORDER.map((code) => {
                const cfg = CURRENCIES[code];
                return (
                  <option key={code} value={code} className="bg-[#141414] text-[#F5F2EC]">
                    {code} ({cfg.symbol})
                  </option>
                );
              })}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
