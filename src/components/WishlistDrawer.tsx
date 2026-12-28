import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import { CurrencyCode, Language, Product } from '../types';
import { formatMoney } from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  language: Language;
  currency: CurrencyCode;
  onClose: () => void;
  onRemove: (product: Product) => void;
  onMoveToBag: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  language,
  currency,
  onClose,
  onRemove,
  onMoveToBag,
}: WishlistDrawerProps) {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.wishlist.title}
    >
      <div
        className="absolute inset-0 bg-[#0D0D0D]/55 backdrop-blur-[2px] drawer-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`relative z-10 w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl border-s border-[#141414]/10 flex flex-col ${
          isRtl ? 'drawer-panel-rtl' : 'drawer-panel-ltr'
        }`}
      >
        <div className="px-6 py-4 border-b border-[#141414]/10 flex items-center justify-between bg-white">
          <h2 className="font-display text-2xl font-semibold text-[#141414]">
            {t.wishlist.title} ({products.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.actions.close}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#141414] hover:bg-[#F3F0EA] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {products.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <h3 className="font-display text-2xl font-medium text-[#141414] mb-2">
              {t.wishlist.emptyTitle}
            </h3>
            <p className="text-sm text-[#6B655B] max-w-xs">{t.wishlist.emptySubtitle}</p>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto divide-y divide-[#141414]/8 px-6">
            {products.map((product) => (
              <li key={product.id} className="py-5 flex gap-4">
                <div className="w-20 h-20 rounded-md bg-[#F3F0EA] overflow-hidden shrink-0 border border-[#141414]/8">
                  <img
                    src={product.image}
                    alt={product.name[language]}
                    referrerPolicy="no-referrer"
                    style={
                      product.imageObjectPosition
                        ? { objectPosition: product.imageObjectPosition }
                        : undefined
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-[#141414] truncate">
                        {product.name[language]}
                      </h3>
                      <p className="text-xs text-[#6B655B] tabular-nums">
                        {formatMoney(product.priceInr, currency, language)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(product)}
                      aria-label={`${t.actions.remove} ${product.name[language]}`}
                      className="p-1 text-[#787166] hover:text-[#B42318] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onMoveToBag(product)}
                    className="mt-3 self-start px-3.5 py-1.5 rounded-md bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors text-xs font-medium"
                  >
                    {t.actions.moveToBag}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
