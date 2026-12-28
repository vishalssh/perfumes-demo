import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  BottleSize,
  CartItem,
  CheckoutForm,
  CurrencyCode,
  Language,
  OrderReceipt,
  Product,
} from '../types';
import {
  calculateCartTotals,
  formatMoney,
  generateOrderNumber,
  VALID_PROMO_CODE,
  validateCheckoutForm,
} from '../utils/commerce';
import { TRANSLATIONS } from '../data/translations';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  language: Language;
  currency: CurrencyCode;
  promoCode: string | null;
  onClose: () => void;
  onUpdateQty: (productId: string, size: BottleSize, delta: number) => void;
  onRemoveItem: (productId: string, size: BottleSize) => void;
  onApplyPromo: (code: string | null) => void;
  onOrderComplete: (receipt: OrderReceipt) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmation';

const EMPTY_FORM: CheckoutForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'cod',
};

export function CartDrawer({
  open,
  items,
  products,
  language,
  currency,
  promoCode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onOrderComplete,
}: CartDrawerProps) {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState<DrawerStep>('bag');
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 'confirmation' && items.length > 0) {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const productMap = new Map(products.map((p) => [p.id, p]));
  const totals = calculateCartTotals(items, products, promoCode);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === VALID_PROMO_CODE) {
      onApplyPromo(cleaned);
      setPromoError(null);
    } else {
      setPromoError(t.cart.promoInvalid);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form, language);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const newReceipt: OrderReceipt = {
      orderNumber: generateOrderNumber(),
      placedAt: new Date().toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      currency,
      language,
      customer: { ...form },
      items: items
        .map((item) => {
          const prod = productMap.get(item.productId);
          if (!prod) return null;
          return {
            productId: prod.id,
            name: prod.name[language],
            size: item.size,
            quantity: item.quantity,
            unitFormatted: formatMoney(prod.priceInr, currency, language, item.size),
            lineFormatted: formatMoney(
              prod.priceInr * item.quantity,
              currency,
              language,
              item.size
            ),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
      subtotalFormatted: formatMoney(totals.subtotalInr, currency, language),
      discountFormatted: totals.promoApplied
        ? `-${formatMoney(totals.discountInr, currency, language)}`
        : null,
      shippingFormatted:
        totals.shippingInr === 0
          ? t.cart.free
          : formatMoney(totals.shippingInr, currency, language),
      totalFormatted: formatMoney(totals.totalInr, currency, language),
      promoCode: totals.promoApplied ? VALID_PROMO_CODE : null,
    };

    setReceipt(newReceipt);
    setStep('confirmation');
    onOrderComplete(newReceipt);
    setForm(EMPTY_FORM);
    setPromoInput('');
    setErrors({});
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmation') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
    >
      <div
        className="absolute inset-0 bg-[#0D0D0D]/55 backdrop-blur-[2px] drawer-backdrop"
        onClick={handleCloseDrawer}
        aria-hidden="true"
      />

      <aside
        className={`relative z-10 w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl border-s border-[#141414]/10 flex flex-col ${
          isRtl ? 'drawer-panel-rtl' : 'drawer-panel-ltr'
        }`}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#141414]/10 flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label={t.cart.backToBag}
                className="p-1.5 -ms-1.5 text-[#141414] hover:text-[#8C6D32] transition-colors rounded"
              >
                <BackArrow className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#141414]">
              {step === 'bag'
                ? `${t.cart.title} (${totals.itemCount})`
                : step === 'checkout'
                  ? t.cart.checkoutTitle
                  : t.cart.orderConfirmedTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label={t.actions.close}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#141414] hover:bg-[#F3F0EA] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmation' && receipt ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="text-center py-4">
              <CheckCircle2 className="w-11 h-11 text-[#8C6D32] mx-auto mb-3" strokeWidth={1.5} />
              <h3 className="font-display text-2xl font-semibold text-[#141414] mb-1">
                {t.cart.orderConfirmedTitle}
              </h3>
              <p className="text-sm text-[#5C574F]">
                {t.cart.orderConfirmedSubtitle(receipt.orderNumber)}
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#141414]/10 p-4 space-y-3 text-sm">
              <div className="flex justify-between text-xs text-[#6B655B]">
                <span>{receipt.orderNumber}</span>
                <span>{receipt.placedAt}</span>
              </div>
              <div className="border-t border-[#141414]/8 pt-3">
                <p className="text-xs font-semibold text-[#141414] mb-1">
                  {t.cart.receiptCustomer}
                </p>
                <p className="text-xs text-[#524E47]">
                  {receipt.customer.fullName} · {receipt.customer.phone}
                </p>
                <p className="text-xs text-[#524E47]">
                  {receipt.customer.address}, {receipt.customer.city}{' '}
                  {receipt.customer.postalCode}
                </p>
              </div>
              <div className="border-t border-[#141414]/8 pt-3">
                <p className="text-xs font-semibold text-[#141414] mb-2">
                  {t.cart.receiptItems}
                </p>
                <ul className="space-y-1.5 text-xs">
                  {receipt.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex items-center justify-between gap-2 text-[#141414]"
                    >
                      <span className="truncate">
                        {item.name} ({item.size === '50ml' ? '50 ml' : '100 ml'}) × {item.quantity}
                      </span>
                      <span className="tabular-nums shrink-0">{item.lineFormatted}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#141414]/8 pt-3 space-y-1 text-xs">
                <div className="flex justify-between text-[#5C574F]">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums">{receipt.subtotalFormatted}</span>
                </div>
                {receipt.discountFormatted && (
                  <div className="flex justify-between text-[#8C6D32]">
                    <span>{t.cart.discount}</span>
                    <span className="tabular-nums">{receipt.discountFormatted}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C574F]">
                  <span>{t.cart.shipping}</span>
                  <span className="tabular-nums">{receipt.shippingFormatted}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#141414] pt-2 border-t border-[#141414]/8">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{receipt.totalFormatted}</span>
                </div>
              </div>
              <div className="border-t border-[#141414]/8 pt-3 flex justify-between text-xs text-[#5C574F]">
                <span>{t.cart.receiptPayment}</span>
                <span className="font-medium text-[#141414]">
                  {receipt.customer.paymentMethod === 'cod'
                    ? t.cart.codLabel
                    : t.cart.cardLabel}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors py-3 rounded-md text-sm font-medium"
            >
              {t.cart.continueShopping}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <h3 className="font-display text-2xl font-medium text-[#141414] mb-2">
              {t.cart.emptyTitle}
            </h3>
            <p className="text-sm text-[#6B655B] max-w-xs mb-6">{t.cart.emptySubtitle}</p>
            <button
              type="button"
              onClick={handleCloseDrawer}
              className="bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors px-6 py-2.5 rounded-md text-sm font-medium"
            >
              {t.cart.continueShopping}
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form onSubmit={handleCheckoutSubmit} noValidate className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-medium text-[#141414] mb-1">
                  {t.cart.fullName}
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-md bg-white border border-[#141414]/15 text-sm text-[#141414] focus:border-[#8C6D32] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="text-[11px] text-[#B42318] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="chk-email" className="block text-xs font-medium text-[#141414] mb-1">
                    {t.cart.email}
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-md bg-white border border-[#141414]/15 text-sm text-[#141414] focus:border-[#8C6D32] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-[#B42318] mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-[#141414] mb-1">
                    {t.cart.phone}
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-md bg-white border border-[#141414]/15 text-sm text-[#141414] focus:border-[#8C6D32] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-[#B42318] mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-medium text-[#141414] mb-1">
                  {t.cart.address}
                </label>
                <input
                  id="chk-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-md bg-white border border-[#141414]/15 text-sm text-[#141414] focus:border-[#8C6D32] focus:outline-none"
                />
                {errors.address && (
                  <p className="text-[11px] text-[#B42318] mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-medium text-[#141414] mb-1">
                    {t.cart.city}
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-md bg-white border border-[#141414]/15 text-sm text-[#141414] focus:border-[#8C6D32] focus:outline-none"
                  />
                  {errors.city && (
                    <p className="text-[11px] text-[#B42318] mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-postal" className="block text-xs font-medium text-[#141414] mb-1">
                    {t.cart.postalCode}
                  </label>
                  <input
                    id="chk-postal"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-md bg-white border border-[#141414]/15 text-sm text-[#141414] focus:border-[#8C6D32] focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="text-[11px] text-[#B42318] mt-1">{errors.postalCode}</p>
                  )}
                </div>
              </div>

              <fieldset className="pt-2">
                <legend className="text-xs font-medium text-[#141414] mb-2">
                  {t.cart.paymentMethod}
                </legend>
                <div className="space-y-2">
                  <label className="flex items-start gap-2.5 p-3 rounded-md border border-[#141414]/15 bg-white cursor-pointer hover:border-[#8C6D32]/60">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={form.paymentMethod === 'cod'}
                      onChange={() => setForm((f) => ({ ...f, paymentMethod: 'cod' }))}
                      className="mt-0.5 accent-[#8C6D32]"
                    />
                    <span className="text-xs">
                      <span className="block font-medium text-[#141414]">{t.cart.codLabel}</span>
                      <span className="text-[#6B655B]">{t.cart.codHint}</span>
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 p-3 rounded-md border border-[#141414]/15 bg-white cursor-pointer hover:border-[#8C6D32]/60">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={form.paymentMethod === 'card'}
                      onChange={() => setForm((f) => ({ ...f, paymentMethod: 'card' }))}
                      className="mt-0.5 accent-[#8C6D32]"
                    />
                    <span className="text-xs">
                      <span className="block font-medium text-[#141414]">{t.cart.cardLabel}</span>
                      <span className="text-[#6B655B]">{t.cart.cardHint}</span>
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>

            <div className="p-6 bg-white border-t border-[#141414]/10 space-y-3">
              <div className="flex justify-between text-sm font-semibold text-[#141414]">
                <span>{t.cart.total}</span>
                <span className="tabular-nums">
                  {formatMoney(totals.totalInr, currency, language)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors py-3 rounded-md text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32]"
              >
                {t.cart.placeOrder}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Free shipping meter */}
            <div className="px-6 py-3.5 bg-[#F3F0EA] border-b border-[#141414]/8">
              <p className="text-xs text-[#4A463F] mb-2">
                {totals.freeShippingUnlocked
                  ? t.cart.freeShippingUnlocked
                  : t.cart.freeShippingRemaining(
                      formatMoney(totals.remainingForFreeShippingInr, currency, language)
                    )}
              </p>
              <div className="h-1.5 w-full bg-[#141414]/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8C6D32] transition-all duration-300"
                  style={{ width: `${totals.freeShippingProgressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <ul className="flex-1 overflow-y-auto divide-y divide-[#141414]/8 px-6">
              {items.map((item) => {
                const product = productMap.get(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.size}`} className="py-5 flex gap-4">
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
                          <h3 className="font-display text-lg font-semibold text-[#141414] leading-snug truncate">
                            {product.name[language]}
                          </h3>
                          <p className="text-xs text-[#6B655B]">
                            {item.size === '50ml' ? '50 ml' : '100 ml'}
                            <span aria-hidden="true"> · </span>
                            <span className="tabular-nums">
                              {formatMoney(product.priceInr, currency, language, item.size)}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.size)}
                          aria-label={`${t.actions.remove} ${product.name[language]}`}
                          className="p-1 text-[#787166] hover:text-[#B42318] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#141414]/15 rounded bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.size, -1)}
                            aria-label={`Decrease quantity for ${product.name[language]}`}
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F3F0EA] transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.size, 1)}
                            aria-label={`Increase quantity for ${product.name[language]}`}
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F3F0EA] transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#141414] tabular-nums">
                          {formatMoney(
                            product.priceInr * item.quantity,
                            currency,
                            language,
                            item.size
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Summary & Promo */}
            <div className="p-6 bg-white border-t border-[#141414]/10 space-y-4">
              <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                <label htmlFor="promo-code" className="block text-[11px] font-medium text-[#5C574F]">
                  {t.cart.promoLabel}
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.cart.promoPlaceholder}
                    className="flex-1 px-3 py-2 rounded-md border border-[#141414]/15 text-xs bg-[#FAF9F6] text-[#141414] focus:border-[#8C6D32] focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-md border border-[#141414] text-xs font-medium text-[#141414] hover:bg-[#141414] hover:text-white transition-colors whitespace-nowrap"
                  >
                    {t.cart.applyPromo}
                  </button>
                </div>
                {totals.promoApplied && (
                  <div className="flex items-center justify-between text-[11px] text-[#8C6D32]">
                    <span>{t.cart.promoApplied}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyPromo(null);
                        setPromoInput('');
                      }}
                      className="underline hover:text-[#141414]"
                    >
                      {t.cart.promoRemove}
                    </button>
                  </div>
                )}
                {promoError && <p className="text-[11px] text-[#B42318]">{promoError}</p>}
              </form>

              <div className="space-y-1.5 text-xs border-t border-[#141414]/8 pt-3">
                <div className="flex justify-between text-[#5C574F]">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums">
                    {formatMoney(totals.subtotalInr, currency, language)}
                  </span>
                </div>
                {totals.promoApplied && (
                  <div className="flex justify-between text-[#8C6D32]">
                    <span>{t.cart.discount}</span>
                    <span className="tabular-nums">
                      -{formatMoney(totals.discountInr, currency, language)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C574F]">
                  <span>{t.cart.shipping}</span>
                  <span className="tabular-nums">
                    {totals.shippingInr === 0
                      ? t.cart.free
                      : formatMoney(totals.shippingInr, currency, language)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#141414] pt-2 border-t border-[#141414]/8">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">
                    {formatMoney(totals.totalInr, currency, language)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full bg-[#141414] text-[#FAF9F6] hover:bg-[#8C6D32] transition-colors py-3 rounded-md text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32]"
              >
                {t.cart.proceedToCheckout}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
