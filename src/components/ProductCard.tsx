import { useState } from 'react';
import { Check, Heart, Plus } from 'lucide-react';
import { CurrencyCode, Language, Product } from '../types';
import { formatMoney } from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';

interface ProductCardProps {
  product: Product;
  language: Language;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export function ProductCard({
  product,
  language,
  currency,
  isWishlisted,
  onSelect,
  onAddToBag,
  onToggleWishlist,
}: ProductCardProps) {
  const t = TRANSLATIONS[language];
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = () => {
    onAddToBag(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const categoryText = t.catalog.categories[product.category];
  const noteText = t.catalog.notes[product.primaryNote];

  return (
    <article className="group flex flex-col bg-white rounded-lg border border-[#141414]/8 overflow-hidden card-lift hover:shadow-[0_14px_34px_-18px_rgba(20,20,20,0.22)]">
      {/* Image Container — uniform 4:3 aspect across every card */}
      <div className="relative aspect-[4/3] w-full bg-[#F3F0EA] overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`${t.actions.viewDetails}: ${product.name[language]}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8C6D32]"
        >
          {!imgFailed ? (
            <img
              src={product.image}
              alt={product.name[language]}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              style={
                product.imageObjectPosition
                  ? { objectPosition: product.imageObjectPosition }
                  : undefined
              }
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${product.fallbackGradient} flex flex-col items-center justify-center p-6 text-[#FAF9F6]`}
            >
              <span className="font-display text-2xl text-center">{product.name[language]}</span>
              <span className="text-xs opacity-75 mt-1">{product.concentration[language]}</span>
            </div>
          )}
        </button>

        {/* Single quiet unboxed tag at top-start */}
        {product.tag && (
          <span className="pointer-events-none absolute top-3 start-3 bg-[#FAF9F6]/90 backdrop-blur-sm text-[#141414] text-[11px] font-medium px-2.5 py-1 rounded-sm">
            {product.tag[language]}
          </span>
        )}

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product)}
          aria-label={
            isWishlisted
              ? `${t.productModal.savedToWishlist}: ${product.name[language]}`
              : `${t.productModal.saveToWishlist}: ${product.name[language]}`
          }
          aria-pressed={isWishlisted}
          className="absolute top-3 end-3 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#FAF9F6]/90 backdrop-blur-sm text-[#141414] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-[#8C6D32]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#8C6D32] text-[#8C6D32]' : 'text-[#141414]'
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Card Body — consistent field order & aligned pricing baseline */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-[12px] text-[#6B655B] mb-1.5">
          <span>{categoryText}</span>
          <span aria-hidden="true">·</span>
          <span>{noteText}</span>
          <span aria-hidden="true">·</span>
          <span>100 ml</span>
        </div>

        <h3 className="font-display text-[22px] leading-snug font-semibold text-[#141414] mb-1">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="text-start hover:text-[#8C6D32] transition-colors focus-visible:outline-2 focus-visible:outline-[#8C6D32] rounded-sm"
          >
            {product.name[language]}
          </button>
        </h3>

        <p className="text-[13px] text-[#5C574F] leading-relaxed mb-4 line-clamp-1">
          {product.subtitle[language]}
        </p>

        <div className="mt-auto pt-3 border-t border-[#141414]/8 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#141414]">
              {formatMoney(product.priceInr, currency, language, '100ml')}
            </span>
            {product.compareAtInr && (
              <span className="text-[12px] text-[#857E73] line-through">
                {formatMoney(product.compareAtInr, currency, language, '100ml')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32] ${
              justAdded
                ? 'bg-[#8C6D32] text-white'
                : 'bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                <span>{t.actions.added}</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                <span>{t.actions.addToBag}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
