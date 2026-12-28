import { useEffect, useState } from 'react';
import { Heart, Minus, Plus, X } from 'lucide-react';
import { BottleSize, CurrencyCode, Language, Product } from '../types';
import { formatMoney } from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';

interface ProductModalProps {
  product: Product | null;
  language: Language;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, size: BottleSize, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
}

export function ProductModal({
  product,
  language,
  currency,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: ProductModalProps) {
  const t = TRANSLATIONS[language];
  const [size, setSize] = useState<BottleSize>('100ml');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSize('100ml');
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, size, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#0D0D0D]/60 backdrop-blur-[2px] drawer-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF9F6] rounded-xl shadow-2xl border border-[#141414]/10 grid grid-cols-1 md:grid-cols-2 modal-panel">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.actions.close}
          className="absolute top-3.5 end-3.5 z-20 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#FAF9F6]/90 text-[#141414] hover:bg-[#141414] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#8C6D32]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left / Start Image */}
        <div className="bg-[#F3F0EA] min-h-[280px] md:min-h-[480px] overflow-hidden flex items-stretch">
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

        {/* Right / End Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6B655B] mb-2">
              <span>{t.catalog.categories[product.category]}</span>
              <span aria-hidden="true">·</span>
              <span>{product.concentration[language]}</span>
              <span aria-hidden="true">·</span>
              <span>
                {product.longevityHours} {t.productModal.longevitySuffix}
              </span>
            </div>

            <h2
              id="product-modal-title"
              className="font-display text-3xl sm:text-[34px] font-semibold text-[#141414] leading-tight mb-2"
            >
              {product.name[language]}
            </h2>

            <div className="flex items-baseline gap-2.5 tabular-nums mb-4">
              <span className="text-xl font-semibold text-[#141414]">
                {formatMoney(product.priceInr, currency, language, size)}
              </span>
              {product.compareAtInr && (
                <span className="text-sm text-[#857E73] line-through">
                  {formatMoney(product.compareAtInr, currency, language, size)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#4A463F] leading-relaxed mb-6">
              {product.description[language]}
            </p>

            {/* Olfactory Pyramid */}
            <div className="border-y border-[#141414]/10 py-4 mb-6">
              <h3 className="text-xs font-semibold text-[#141414] mb-3 tracking-[0.02em]">
                {t.productModal.pyramidTitle}
              </h3>
              <dl className="space-y-2.5 text-xs">
                <div className="grid grid-cols-[88px_1fr] gap-2">
                  <dt className="text-[#787166] font-medium">{t.productModal.topNotes}</dt>
                  <dd className="text-[#141414]">
                    {product.notes.top.map((n) => n[language]).join(' · ')}
                  </dd>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-2">
                  <dt className="text-[#787166] font-medium">{t.productModal.heartNotes}</dt>
                  <dd className="text-[#141414]">
                    {product.notes.heart.map((n) => n[language]).join(' · ')}
                  </dd>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-2">
                  <dt className="text-[#787166] font-medium">{t.productModal.baseNotes}</dt>
                  <dd className="text-[#141414]">
                    {product.notes.base.map((n) => n[language]).join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Size Selector */}
            <div className="mb-5">
              <span className="block text-xs font-medium text-[#5C574F] mb-2">
                {t.productModal.sizeLabel}
              </span>
              <div className="grid grid-cols-2 gap-2.5" role="group" aria-label={t.productModal.sizeLabel}>
                {(['50ml', '100ml'] as BottleSize[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={size === option}
                    onClick={() => setSize(option)}
                    className={`py-2.5 px-3 rounded-md border text-xs font-medium flex items-center justify-between transition-colors focus-visible:outline-2 focus-visible:outline-[#8C6D32] ${
                      size === option
                        ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                        : 'border-[#141414]/15 bg-white text-[#141414] hover:border-[#141414]/40'
                    }`}
                  >
                    <span>{option === '50ml' ? '50 ml' : '100 ml'}</span>
                    <span className="tabular-nums opacity-90">
                      {formatMoney(product.priceInr, currency, language, option)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5C574F]">
                {t.productModal.quantityLabel}
              </span>
              <div className="inline-flex items-center border border-[#141414]/15 rounded-md bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#141414] hover:bg-[#F3F0EA] transition-colors rounded-s-md"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#141414] hover:bg-[#F3F0EA] transition-colors rounded-e-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors py-3 px-5 rounded-md text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32]"
              >
                {t.actions.addToBag} —{' '}
                <span className="tabular-nums">
                  {formatMoney(product.priceInr * quantity, currency, language, size)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product)}
                aria-label={isWishlisted ? t.productModal.savedToWishlist : t.productModal.saveToWishlist}
                aria-pressed={isWishlisted}
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-[#141414]/20 bg-white hover:border-[#8C6D32] transition-colors shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#8C6D32] text-[#8C6D32]' : 'text-[#141414]'
                  }`}
                />
              </button>
            </div>
            <p className="text-[11px] text-[#787166] text-center">
              {t.productModal.freeShippingNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
