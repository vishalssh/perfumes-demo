import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  BottleSize,
  CartItem,
  Category,
  CurrencyCode,
  Language,
  Product,
  ScentNote,
  SortOption,
} from './types';
import { FREEZE_PRODUCT_ID, PRODUCTS } from './data/products';
import { TRANSLATIONS } from './data/translations';
import { calculateCartTotals, filterAndSortProducts } from './utils/commerce';
import { UtilityBar } from './components/UtilityBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SpotlightSection } from './components/SpotlightSection';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  language: 'riiffs_language',
  currency: 'riiffs_currency',
  cart: 'riiffs_cart',
  wishlist: 'riiffs_wishlist',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.language, 'en')
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>(STORAGE_KEYS.currency, 'INR')
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [promoCode, setPromoCode] = useState<string | null>(null);

  const [category, setCategory] = useState<Category>('all');
  const [note, setNote] = useState<ScentNote>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[language];

  // Sync document direction, language, and tab title
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title =
      language === 'ar'
        ? 'ريفز بارفيومز — عطور عربية وعصرية فاخرة'
        : 'RiiFFS Parfums — Luxury Arabian & Contemporary Fragrances';
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {
      // Ignore
    }
  }, [currency]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  };

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, { category, note, query, sortBy }),
    [category, note, query, sortBy]
  );

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, PRODUCTS, promoCode),
    [cart, promoCode]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const freezeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === FREEZE_PRODUCT_ID) ?? PRODUCTS[0],
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavigateCategory = (nextCat: Category) => {
    setCategory(nextCat);
    setNote('all');
    scrollToSection('collection');
  };

  const handleAddToBag = (product: Product, size: BottleSize = '100ml', quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: Math.min(20, next[existingIndex].quantity + quantity),
        };
        return next;
      }
      return [...prev, { productId: product.id, size, quantity }];
    });
    showToast(t.toast.addedToBag(product.name[language]));
  };

  const handleUpdateCartQty = (productId: string, size: BottleSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: BottleSize) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.size === size)));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      showToast(
        exists
          ? t.toast.removedWishlist(product.name[language])
          : t.toast.savedWishlist(product.name[language])
      );
      return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
    });
  };

  const handleMoveWishlistToBag = (product: Product) => {
    handleAddToBag(product, '100ml', 1);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
    setWishlistOpen(false);
    setCartOpen(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
    setPromoCode(null);
  };

  const clearAllFilters = () => {
    setCategory('all');
    setNote('all');
    setQuery('');
    setSortBy('featured');
  };

  const categories: Category[] = ['all', 'men', 'women', 'unisex', 'prive'];
  const notes: ScentNote[] = ['all', 'oud', 'amber', 'floral', 'fresh', 'gourmand'];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141414]">
      <div className="sticky top-0 z-40">
        <UtilityBar
          language={language}
          currency={currency}
          onLanguageChange={setLanguage}
          onCurrencyChange={setCurrency}
        />

        <Header
          language={language}
          bagCount={cartTotals.itemCount}
          wishlistCount={wishlistIds.length}
          searchOpen={searchOpen}
          onToggleSearch={() => setSearchOpen((prev) => !prev)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBag={() => setCartOpen(true)}
          onNavigateCategory={handleNavigateCategory}
          onNavigateHeritage={() => scrollToSection('heritage')}
        />
      </div>

      {/* Expandable Inline Search Bar */}
      {searchOpen && (
        <div className="bg-white border-b border-[#141414]/10">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center gap-3">
            <Search className="w-4 h-4 text-[#787166] shrink-0" aria-hidden="true" />
            <label htmlFor="catalog-search" className="sr-only">
              {t.actions.search}
            </label>
            <input
              ref={searchInputRef}
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim()) {
                  document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              placeholder={t.actions.searchPlaceholder}
              className="flex-1 text-sm bg-transparent text-[#141414] placeholder:text-[#8E877B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs text-[#6B655B] hover:text-[#141414] whitespace-nowrap"
              >
                {t.actions.clearSearch}
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label={t.actions.close}
              className="p-1.5 text-[#5C574F] hover:text-[#141414] rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        <Hero
          language={language}
          onExplore={() => scrollToSection('collection')}
          onDiscoverFreeze={() => setSelectedProduct(freezeProduct)}
        />

        {/* Featured Collection & Filter Controls */}
        <section
          id="collection"
          className="scroll-mt-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#8C6D32] font-medium mb-2">
                {t.catalog.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#141414] leading-tight">
                {t.catalog.title}
              </h2>
            </div>
            <p className="text-sm text-[#6B655B] tabular-nums">
              {t.catalog.resultsCount(filteredProducts.length)}
            </p>
          </div>

          {/* Interactive Filter Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#141414]/10">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.catalog.title}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#8C6D32] ${
                    category === cat
                      ? 'bg-[#141414] text-[#FAF9F6]'
                      : 'bg-[#F3F0EA] text-[#4A463F] hover:bg-[#E8E2D7] hover:text-[#141414]'
                  }`}
                >
                  {t.catalog.categories[cat]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-[#6B655B]">
                <span>{t.catalog.notesLabel}</span>
                <select
                  value={note}
                  onChange={(e) => setNote(e.target.value as ScentNote)}
                  className="px-3 py-2 rounded-md bg-white border border-[#141414]/15 text-xs font-medium text-[#141414] focus:outline-none focus:border-[#8C6D32]"
                >
                  {notes.map((n) => (
                    <option key={n} value={n}>
                      {t.catalog.notes[n]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-[#6B655B]">
                <span>{t.catalog.sortLabel}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 rounded-md bg-white border border-[#141414]/15 text-xs font-medium text-[#141414] focus:outline-none focus:border-[#8C6D32]"
                >
                  {(['featured', 'bestsellers', 'price-asc', 'price-desc'] as SortOption[]).map(
                    (opt) => (
                      <option key={opt} value={opt}>
                        {t.catalog.sorts[opt]}
                      </option>
                    )
                  )}
                </select>
              </label>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#141414]/8 py-16 px-6 text-center">
              <h3 className="font-display text-2xl font-medium text-[#141414] mb-2">
                {t.catalog.emptyTitle}
              </h3>
              <p className="text-sm text-[#6B655B] max-w-md mx-auto mb-6">
                {t.catalog.emptySubtitle}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2.5 rounded-md bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors text-xs font-medium"
              >
                {t.actions.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  language={language}
                  currency={currency}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onSelect={setSelectedProduct}
                  onAddToBag={(p) => handleAddToBag(p, '100ml', 1)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          )}
        </section>

        <SpotlightSection
          product={freezeProduct}
          language={language}
          currency={currency}
          onAddToBag={(p) => {
            handleAddToBag(p, '100ml', 1);
            setCartOpen(true);
          }}
          onViewDetails={setSelectedProduct}
        />
      </main>

      <Footer
        language={language}
        currency={currency}
        onLanguageChange={setLanguage}
        onCurrencyChange={setCurrency}
        onNavigateCategory={handleNavigateCategory}
        onNavigateHeritage={() => scrollToSection('heritage')}
      />

      <ProductModal
        product={selectedProduct}
        language={language}
        currency={currency}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        products={PRODUCTS}
        language={language}
        currency={currency}
        promoCode={promoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onApplyPromo={setPromoCode}
        onOrderComplete={handleOrderComplete}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        language={language}
        currency={currency}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={handleMoveWishlistToBag}
      />

      {/* Polite Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-50 bg-[#141414] text-[#FAF9F6] text-xs font-medium px-5 py-2.5 rounded-md shadow-lg border border-white/10 whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
