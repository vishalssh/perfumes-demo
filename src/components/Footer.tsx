import { Category, CurrencyCode, Language } from '../types';
import { CURRENCIES, CURRENCY_ORDER } from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
  currency: CurrencyCode;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (code: CurrencyCode) => void;
  onNavigateCategory: (category: Category) => void;
  onNavigateHeritage: () => void;
}

export function Footer({
  language,
  currency,
  onLanguageChange,
  onCurrencyChange,
  onNavigateCategory,
  onNavigateHeritage,
}: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="bg-[#141414] text-[#E6E0D6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <p className="font-display text-3xl font-semibold text-white mb-3">
              {t.brandName}
            </p>
            <p className="text-xs leading-relaxed text-[#B9B2A5] max-w-xs mb-4">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-[#D9BE7D]">{t.footer.dubaiOrigin}</p>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-3">
              {t.footer.collectionsHeading}
            </h3>
            <ul className="space-y-2 text-xs text-[#C7C0B4]">
              {(['all', 'men', 'women', 'unisex', 'prive'] as Category[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory(cat)}
                    className="hover:text-white transition-colors"
                  >
                    {t.catalog.categories[cat]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & House */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-3">
              {t.footer.visitHeading}
            </h3>
            <ul className="space-y-2 text-xs text-[#C7C0B4]">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHeritage}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.aboutLink}
                </button>
              </li>
              <li>{t.footer.mumbaiLine}</li>
              <li>{t.footer.emailLine}</li>
            </ul>
          </div>

          {/* Language & Currency Controls */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-3">
              {t.footer.preferencesHeading}
            </h3>
            <div className="space-y-3">
              <div className="inline-flex items-center bg-white/10 rounded-md p-0.5">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                    language === 'en' ? 'bg-[#F5F2EC] text-[#141414]' : 'text-[#D8D2C6] hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('ar')}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                    language === 'ar' ? 'bg-[#F5F2EC] text-[#141414]' : 'text-[#D8D2C6] hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>

              <div>
                <label className="sr-only" htmlFor="footer-currency">
                  {t.currencyLabel}
                </label>
                <select
                  id="footer-currency"
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                  className="w-full max-w-[200px] px-3 py-2 rounded-md bg-white/10 border border-white/15 text-xs text-white focus:outline-none focus:border-[#D9BE7D]"
                >
                  {CURRENCY_ORDER.map((code) => (
                    <option key={code} value={code} className="bg-[#141414] text-white">
                      {code} ({CURRENCIES[code].symbol}) — {CURRENCIES[code].label[language]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A59E92]">
          <p>{t.footer.copyright}</p>
          <p>
            {t.footer.shippingLink} · {t.footer.returnsLink} · {t.footer.privacyLink}
          </p>
        </div>
      </div>
    </footer>
  );
}
