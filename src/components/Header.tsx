import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Category, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  language: Language;
  bagCount: number;
  wishlistCount: number;
  searchOpen: boolean;
  onToggleSearch: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onNavigateCategory: (category: Category) => void;
  onNavigateHeritage: () => void;
}

export function Header({
  language,
  bagCount,
  wishlistCount,
  searchOpen,
  onToggleSearch,
  onOpenWishlist,
  onOpenBag,
  onNavigateCategory,
  onNavigateHeritage,
}: HeaderProps) {
  const t = TRANSLATIONS[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'collection', label: t.nav.collection, action: () => onNavigateCategory('all') },
    { key: 'men', label: t.nav.men, action: () => onNavigateCategory('men') },
    { key: 'women', label: t.nav.women, action: () => onNavigateCategory('women') },
    { key: 'prive', label: t.nav.prive, action: () => onNavigateCategory('prive') },
    { key: 'heritage', label: t.nav.heritage, action: onNavigateHeritage },
  ];

  return (
    <header className="bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#141414]/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.actions.close : 'Menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 -ms-2 text-[#141414] hover:text-[#8C6D32] transition-colors rounded focus-visible:outline-2 focus-visible:outline-[#8C6D32]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="#top"
            className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#141414] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            {t.brandName}
          </a>
        </div>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.action}
              className="text-sm font-medium text-[#4A463F] hover:text-[#141414] whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-[1px] after:bg-[#8C6D32] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center focus-visible:outline-2 focus-visible:outline-[#8C6D32] rounded-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Search, Wishlist, and Bag actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSearch}
            aria-label={t.actions.search}
            aria-expanded={searchOpen}
            className="min-w-10 min-h-10 inline-flex items-center justify-center text-[#141414] hover:text-[#8C6D32] transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-[#8C6D32]"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`${t.actions.wishlist}${wishlistCount > 0 ? ` (${wishlistCount})` : ''}`}
            className="min-w-10 min-h-10 inline-flex items-center justify-center gap-1.5 text-[#141414] hover:text-[#8C6D32] transition-colors rounded-md px-2 focus-visible:outline-2 focus-visible:outline-[#8C6D32]"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="text-[11px] font-semibold tabular-nums text-[#8C6D32]">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`${t.actions.bag} (${bagCount})`}
            className="min-h-10 inline-flex items-center gap-2 bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors px-3.5 sm:px-4 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
            <span className="hidden sm:inline">{t.actions.bag}</span>
            <span className="tabular-nums font-semibold">({bagCount})</span>
          </button>
        </div>
      </div>

      {/* Mobile slide-down nav */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#141414]/10 bg-[#FAF9F6] px-4 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                item.action();
              }}
              className="text-start py-2.5 px-2 text-sm font-medium text-[#141414] hover:bg-[#F3F0EA] rounded-md transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
