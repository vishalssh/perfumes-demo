import {
  BottleSize,
  CartItem,
  Category,
  CheckoutForm,
  CurrencyCode,
  CurrencyConfig,
  Language,
  Product,
  ScentNote,
  SortOption,
} from '../types';
import { TRANSLATIONS } from '../data/translations';

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    rateFromInr: 1,
    decimals: 0,
    label: { en: 'Indian Rupee', ar: 'روبية هندية' },
    flagLabel: 'IN',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    rateFromInr: 0.0119,
    decimals: 2,
    label: { en: 'US Dollar', ar: 'دولار أمريكي' },
    flagLabel: 'US',
  },
  AED: {
    code: 'AED',
    symbol: 'د.إ',
    rateFromInr: 0.0437,
    decimals: 0,
    label: { en: 'UAE Dirham', ar: 'درهم إماراتي' },
    flagLabel: 'AE',
  },
  SAR: {
    code: 'SAR',
    symbol: '﷼',
    rateFromInr: 0.0446,
    decimals: 0,
    label: { en: 'Saudi Riyal', ar: 'ريال سعودي' },
    flagLabel: 'SA',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    rateFromInr: 0.0109,
    decimals: 2,
    label: { en: 'Euro', ar: 'يورو' },
    flagLabel: 'EU',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    rateFromInr: 0.0094,
    decimals: 2,
    label: { en: 'British Pound', ar: 'جنيه إسترليني' },
    flagLabel: 'GB',
  },
};

export const CURRENCY_ORDER: CurrencyCode[] = ['INR', 'USD', 'AED', 'SAR', 'EUR', 'GBP'];

export const SIZE_MULTIPLIERS: Record<BottleSize, number> = {
  '50ml': 0.68,
  '100ml': 1,
};

export const FREE_SHIPPING_THRESHOLD_INR = 3500;
export const FLAT_SHIPPING_INR = 299;
export const VALID_PROMO_CODE = 'RIIFFS10';
export const PROMO_DISCOUNT_RATE = 0.1;

export function getUnitPriceInr(baseInr: number, size: BottleSize = '100ml'): number {
  return Math.round(baseInr * SIZE_MULTIPLIERS[size]);
}

export function convertAmount(amountInr: number, currency: CurrencyCode): number {
  const cfg = CURRENCIES[currency];
  const raw = amountInr * cfg.rateFromInr;
  if (cfg.decimals === 0) {
    return Math.round(raw);
  }
  return Math.round(raw * 100) / 100;
}

export function formatConvertedAmount(
  convertedAmount: number,
  currency: CurrencyCode,
  language: Language = 'en'
): string {
  const cfg = CURRENCIES[currency];
  const formattedNumber = new Intl.NumberFormat(language === 'ar' ? 'ar-AE-u-nu-latn' : 'en-US', {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  }).format(convertedAmount);

  // Prefix symbol for INR/USD/EUR/GBP; spaced symbol for AED/SAR
  if (currency === 'AED' || currency === 'SAR') {
    return language === 'ar' ? `${formattedNumber} ${cfg.symbol}` : `${currency} ${formattedNumber}`;
  }
  return `${cfg.symbol}${formattedNumber}`;
}

export function formatMoney(
  amountInr: number,
  currency: CurrencyCode,
  language: Language = 'en',
  size: BottleSize = '100ml'
): string {
  const adjustedInr = getUnitPriceInr(amountInr, size);
  const converted = convertAmount(adjustedInr, currency);
  return formatConvertedAmount(converted, currency, language);
}

export interface FilterParams {
  category: Category;
  note: ScentNote;
  query: string;
  sortBy: SortOption;
}

export function filterAndSortProducts(products: Product[], params: FilterParams): Product[] {
  const normalizedQuery = params.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (params.category === 'prive') {
      if (!product.isPrive) return false;
    } else if (params.category !== 'all') {
      if (product.category !== params.category) return false;
    }

    if (params.note !== 'all' && product.primaryNote !== params.note) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchableChunks = [
        product.name.en,
        product.name.ar,
        product.subtitle.en,
        product.subtitle.ar,
        product.description.en,
        product.description.ar,
        product.primaryNote,
        product.category,
        ...product.notes.top.flatMap((n) => [n.en, n.ar]),
        ...product.notes.heart.flatMap((n) => [n.en, n.ar]),
        ...product.notes.base.flatMap((n) => [n.en, n.ar]),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableChunks.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  if (params.sortBy === 'price-asc') {
    sorted.sort((a, b) => a.priceInr - b.priceInr);
  } else if (params.sortBy === 'price-desc') {
    sorted.sort((a, b) => b.priceInr - a.priceInr);
  } else if (params.sortBy === 'bestsellers') {
    sorted.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
  }

  return sorted;
}

export interface CartTotals {
  itemCount: number;
  subtotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  promoApplied: boolean;
  freeShippingUnlocked: boolean;
  remainingForFreeShippingInr: number;
  freeShippingProgressPct: number;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  appliedPromoCode: string | null
): CartTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotalInr = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || item.quantity <= 0) continue;
    itemCount += item.quantity;
    subtotalInr += getUnitPriceInr(product.priceInr, item.size) * item.quantity;
  }

  const normalizedPromo = appliedPromoCode?.trim().toUpperCase() ?? '';
  const promoApplied = normalizedPromo === VALID_PROMO_CODE && subtotalInr > 0;
  const discountInr = promoApplied ? Math.round(subtotalInr * PROMO_DISCOUNT_RATE) : 0;
  const afterDiscountInr = Math.max(0, subtotalInr - discountInr);

  const freeShippingUnlocked = afterDiscountInr >= FREE_SHIPPING_THRESHOLD_INR;
  const shippingInr =
    subtotalInr === 0 || freeShippingUnlocked ? 0 : FLAT_SHIPPING_INR;
  const totalInr = afterDiscountInr + shippingInr;
  const remainingForFreeShippingInr = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - afterDiscountInr
  );
  const freeShippingProgressPct = Math.min(
    100,
    Math.round((afterDiscountInr / FREE_SHIPPING_THRESHOLD_INR) * 100)
  );

  return {
    itemCount,
    subtotalInr,
    discountInr,
    shippingInr,
    totalInr,
    promoApplied,
    freeShippingUnlocked,
    remainingForFreeShippingInr,
    freeShippingProgressPct,
  };
}

export function validateCheckoutForm(
  form: CheckoutForm,
  language: Language
): Partial<Record<keyof CheckoutForm, string>> {
  const t = TRANSLATIONS[language].validation;
  const errors: Partial<Record<keyof CheckoutForm, string>> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = t.fullName;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = t.email;
  }
  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = t.phone;
  }
  if (form.address.trim().length < 5) {
    errors.address = t.address;
  }
  if (form.city.trim().length < 2) {
    errors.city = t.city;
  }
  if (form.postalCode.trim().length < 3) {
    errors.postalCode = t.postalCode;
  }

  return errors;
}

export function generateOrderNumber(seed?: number): string {
  const suffix = seed ?? Math.floor(1000 + Math.random() * 9000);
  return `RF-2026-${suffix}`;
}
