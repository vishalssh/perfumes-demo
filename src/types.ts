export type Language = 'en' | 'ar';

export type CurrencyCode = 'INR' | 'USD' | 'AED' | 'SAR' | 'EUR' | 'GBP';

export type Category = 'all' | 'men' | 'women' | 'unisex' | 'prive';

export type ScentNote = 'all' | 'oud' | 'amber' | 'floral' | 'fresh' | 'gourmand';

export type BottleSize = '50ml' | '100ml';

export type SortOption = 'featured' | 'bestsellers' | 'price-asc' | 'price-desc';

export type PaymentMethod = 'cod' | 'card';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  category: Exclude<Category, 'all'>;
  isPrive: boolean;
  isBestseller: boolean;
  primaryNote: Exclude<ScentNote, 'all'>;
  concentration: LocalizedText;
  longevityHours: string;
  priceInr: number;
  compareAtInr?: number;
  tag?: LocalizedText;
  description: LocalizedText;
  notes: {
    top: LocalizedText[];
    heart: LocalizedText[];
    base: LocalizedText[];
  };
  image: string;
  imageObjectPosition?: string;
  fallbackGradient: string;
}

export interface CartItem {
  productId: string;
  size: BottleSize;
  quantity: number;
}

export interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  currency: CurrencyCode;
  language: Language;
  customer: CheckoutForm;
  items: {
    productId: string;
    name: string;
    size: BottleSize;
    quantity: number;
    unitFormatted: string;
    lineFormatted: string;
  }[];
  subtotalFormatted: string;
  discountFormatted: string | null;
  shippingFormatted: string;
  totalFormatted: string;
  promoCode: string | null;
}

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromInr: number;
  decimals: number;
  label: LocalizedText;
  flagLabel: string;
}
