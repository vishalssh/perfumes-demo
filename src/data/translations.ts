import { Category, Language, ScentNote, SortOption } from '../types';

export interface TranslationDict {
  brandName: string;
  utilityNotice: string;
  languageLabel: string;
  currencyLabel: string;
  nav: {
    collection: string;
    men: string;
    women: string;
    prive: string;
    heritage: string;
  };
  actions: {
    search: string;
    searchPlaceholder: string;
    clearSearch: string;
    wishlist: string;
    bag: string;
    addToBag: string;
    added: string;
    viewDetails: string;
    close: string;
    remove: string;
    moveToBag: string;
    exploreCollection: string;
    shopSpotlight: string;
    clearFilters: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  catalog: {
    kicker: string;
    title: string;
    resultsCount: (count: number) => string;
    sortLabel: string;
    notesLabel: string;
    emptyTitle: string;
    emptySubtitle: string;
    categories: Record<Category, string>;
    notes: Record<ScentNote, string>;
    sorts: Record<SortOption, string>;
  };
  productModal: {
    sizeLabel: string;
    quantityLabel: string;
    longevityLabel: string;
    longevitySuffix: string;
    pyramidTitle: string;
    topNotes: string;
    heartNotes: string;
    baseNotes: string;
    saveToWishlist: string;
    savedToWishlist: string;
    freeShippingNote: string;
  };
  spotlight: {
    kicker: string;
    title: string;
    body: string;
    topLabel: string;
    heartLabel: string;
    baseLabel: string;
  };
  heritage: {
    kicker: string;
    title: string;
    body: string;
    stats: { value: string; label: string }[];
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    continueShopping: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: (amount: string) => string;
    promoLabel: string;
    promoPlaceholder: string;
    applyPromo: string;
    promoApplied: string;
    promoInvalid: string;
    promoRemove: string;
    subtotal: string;
    discount: string;
    shipping: string;
    free: string;
    total: string;
    proceedToCheckout: string;
    backToBag: string;
    checkoutTitle: string;
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: string;
    codLabel: string;
    codHint: string;
    cardLabel: string;
    cardHint: string;
    placeOrder: string;
    orderConfirmedTitle: string;
    orderConfirmedSubtitle: (num: string) => string;
    receiptCustomer: string;
    receiptItems: string;
    receiptPayment: string;
  };
  wishlist: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  footer: {
    tagline: string;
    collectionsHeading: string;
    houseHeading: string;
    visitHeading: string;
    aboutLink: string;
    shippingLink: string;
    returnsLink: string;
    privacyLink: string;
    dubaiOrigin: string;
    mumbaiLine: string;
    emailLine: string;
    preferencesHeading: string;
    copyright: string;
  };
  validation: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  toast: {
    addedToBag: (name: string) => string;
    savedWishlist: (name: string) => string;
    removedWishlist: (name: string) => string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    brandName: 'RiiFFS Parfums',
    utilityNotice: 'Complimentary express shipping on orders over',
    languageLabel: 'Language',
    currencyLabel: 'Currency',
    nav: {
      collection: 'Collection',
      men: 'For Men',
      women: 'For Women',
      prive: 'Privé',
      heritage: 'Heritage',
    },
    actions: {
      search: 'Search fragrances',
      searchPlaceholder: 'Search by name or note (e.g. oud, rose, bergamot)...',
      clearSearch: 'Clear search',
      wishlist: 'Wishlist',
      bag: 'Bag',
      addToBag: 'Add to Bag',
      added: 'Added',
      viewDetails: 'View Details',
      close: 'Close',
      remove: 'Remove',
      moveToBag: 'Move to Bag',
      exploreCollection: 'Explore Collection',
      shopSpotlight: 'Discover Freeze',
      clearFilters: 'Reset filters',
    },
    hero: {
      kicker: 'Privé Extrait Collection',
      title: 'Scent woven between Dubai heritage and modern poise',
      subtitle:
        'High-concentration Extrait and Eau de Parfum creations composed with aged oud, French florals, and luminous amber.',
      primaryCta: 'Explore Collection',
      secondaryCta: 'Discover Freeze',
    },
    catalog: {
      kicker: 'Curated Library',
      title: 'Signature Fragrances',
      resultsCount: (count) => `${count} ${count === 1 ? 'creation' : 'creations'}`,
      sortLabel: 'Sort by',
      notesLabel: 'Scent note',
      emptyTitle: 'No fragrances match your current selection',
      emptySubtitle: 'Try clearing a filter or searching for another note such as oud, amber, or bergamot.',
      categories: {
        all: 'All',
        men: 'For Men',
        women: 'For Women',
        unisex: 'Unisex',
        prive: 'Privé',
      },
      notes: {
        all: 'All Notes',
        oud: 'Oud',
        amber: 'Amber',
        floral: 'Floral',
        fresh: 'Fresh',
        gourmand: 'Gourmand',
      },
      sorts: {
        featured: 'Featured',
        bestsellers: 'Bestsellers',
        'price-asc': 'Price: Low to High',
        'price-desc': 'Price: High to Low',
      },
    },
    productModal: {
      sizeLabel: 'Bottle Size',
      quantityLabel: 'Quantity',
      longevityLabel: 'Longevity',
      longevitySuffix: 'hours',
      pyramidTitle: 'Olfactory Pyramid',
      topNotes: 'Top Notes',
      heartNotes: 'Heart Notes',
      baseNotes: 'Base Notes',
      saveToWishlist: 'Save to Wishlist',
      savedToWishlist: 'Saved in Wishlist',
      freeShippingNote: 'Authentic UAE formulation · Dispatched within 24 hours',
    },
    spotlight: {
      kicker: 'Most Popular',
      title: 'Freeze',
      body: 'A breath of arctic clarity where zesty bergamot and crisp spearmint meet an invigorating heart of ginger and clary sage, settling effortlessly into clean cedarwood and mineral amber.',
      topLabel: 'Top',
      heartLabel: 'Heart',
      baseLabel: 'Base',
    },
    heritage: {
      kicker: 'About RiiFFS',
      title: 'A dialogue between ancient souks and modern cities',
      body: 'Our master perfumers weave hand-selected oud, French florals, and resinous amber into liquid art—honoring Middle Eastern perfumery while embracing effortless daily wear. Every bottle is compounded for generous projection and remarkable longevity across climates.',
      stats: [
        { value: '25%', label: 'Extrait oil concentration' },
        { value: '12+ hrs', label: 'Average skin longevity' },
        { value: '6', label: 'Global currencies supported' },
      ],
    },
    cart: {
      title: 'Shopping Bag',
      emptyTitle: 'Your bag is empty',
      emptySubtitle: 'Explore our signature Oud, Amber, and Fresh compositions to add your next scent.',
      continueShopping: 'Continue Shopping',
      freeShippingUnlocked: 'Complimentary express shipping unlocked.',
      freeShippingRemaining: (amount) => `Add ${amount} more for complimentary shipping.`,
      promoLabel: 'Promo Code (try RIIFFS10)',
      promoPlaceholder: 'Enter code',
      applyPromo: 'Apply',
      promoApplied: 'RIIFFS10 applied — 10% off your order.',
      promoInvalid: 'Unrecognized code. Try RIIFFS10 for 10% off.',
      promoRemove: 'Remove code',
      subtotal: 'Subtotal',
      discount: 'Discount (10%)',
      shipping: 'Shipping',
      free: 'Complimentary',
      total: 'Total',
      proceedToCheckout: 'Proceed to Checkout',
      backToBag: 'Back to Bag',
      checkoutTitle: 'Checkout Details',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      address: 'Delivery Address',
      city: 'City',
      postalCode: 'Postal Code',
      paymentMethod: 'Payment Method',
      codLabel: 'Cash on Delivery',
      codHint: 'Pay upon arrival at your doorstep.',
      cardLabel: 'Card / Digital Payment',
      cardHint: 'Demo order confirmation — no real charge.',
      placeOrder: 'Place Order',
      orderConfirmedTitle: 'Order Confirmed',
      orderConfirmedSubtitle: (num) => `Order ${num} has been received and is being prepared for dispatch.`,
      receiptCustomer: 'Delivering to',
      receiptItems: 'Summary',
      receiptPayment: 'Payment',
    },
    wishlist: {
      title: 'Saved Fragrances',
      emptyTitle: 'No saved fragrances yet',
      emptySubtitle: 'Tap the heart on any bottle to curate your personal scent wardrobe.',
    },
    footer: {
      tagline: 'Luxury Arabian and contemporary fine fragrances compounded in the UAE.',
      collectionsHeading: 'Collections',
      houseHeading: 'House',
      visitHeading: 'Contact & Origin',
      aboutLink: 'Our Heritage',
      shippingLink: 'Shipping Policy',
      returnsLink: 'Returns & Refunds',
      privacyLink: 'Privacy Policy',
      dubaiOrigin: 'Crafted & bottled in the UAE',
      mumbaiLine: 'Belasis Road, Mumbai Central — 400008',
      emailLine: 'support@riiffs-atelier.example',
      preferencesHeading: 'Region & Language',
      copyright: '© 2026 RiiFFS Parfums. All rights reserved.',
    },
    validation: {
      fullName: 'Please enter your full name.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid phone number.',
      address: 'Please enter a street delivery address.',
      city: 'Please enter your city.',
      postalCode: 'Please enter a postal or ZIP code.',
    },
    toast: {
      addedToBag: (name) => `Added ${name} to your bag`,
      savedWishlist: (name) => `Saved ${name} to wishlist`,
      removedWishlist: (name) => `Removed ${name} from wishlist`,
    },
  },
  ar: {
    brandName: 'ريفز بارفيومز',
    utilityNotice: 'شحن سريع مجاني للطلبات التي تتجاوز',
    languageLabel: 'اللغة',
    currencyLabel: 'العملة',
    nav: {
      collection: 'المجموعة',
      men: 'للرجال',
      women: 'للنساء',
      prive: 'بريفيه',
      heritage: 'تراثنا',
    },
    actions: {
      search: 'البحث عن عطر',
      searchPlaceholder: 'ابحث بالاسم أو النوتة العطرية (مثل عود، ورد، برغموت)...',
      clearSearch: 'مسح البحث',
      wishlist: 'المفضلة',
      bag: 'الحقيبة',
      addToBag: 'أضف إلى الحقيبة',
      added: 'تمت الإضافة',
      viewDetails: 'التفاصيل',
      close: 'إغلاق',
      remove: 'حذف',
      moveToBag: 'نقل للحقيبة',
      exploreCollection: 'استكشف المجموعة',
      shopSpotlight: 'اكتشف فريز',
      clearFilters: 'إعادة ضبط الفلاتر',
    },
    hero: {
      kicker: 'مجموعة بريفيه إكستريت',
      title: 'عطور تنسج بين أصالة دبي وأناقة العصر',
      subtitle:
        'إبداعات إكستريت وأو دو بارفان بتركيز عالٍ، ممزوجة من العود المعتّق والزهور الفرنسية والعنبر المضيء.',
      primaryCta: 'استكشف المجموعة',
      secondaryCta: 'اكتشف فريز',
    },
    catalog: {
      kicker: 'المكتبة المختارة',
      title: 'عطورنا المميّزة',
      resultsCount: (count) =>
        count === 1 ? 'عطر واحد' : count === 2 ? 'عطران' : `${count} عطور`,
      sortLabel: 'الترتيب حسب',
      notesLabel: 'النوتة العطرية',
      emptyTitle: 'لا توجد عطور تطابق خياراتك الحالية',
      emptySubtitle: 'جرّب إزالة أحد الفلاتر أو البحث عن نوتة أخرى مثل العود أو العنبر أو البرغموت.',
      categories: {
        all: 'الكل',
        men: 'للرجال',
        women: 'للنساء',
        unisex: 'للجنسين',
        prive: 'بريفيه',
      },
      notes: {
        all: 'جميع النوتات',
        oud: 'عود',
        amber: 'عنبر',
        floral: 'زهري',
        fresh: 'منعش',
        gourmand: 'جورماند',
      },
      sorts: {
        featured: 'المميّزة',
        bestsellers: 'الأكثر مبيعاً',
        'price-asc': 'السعر: من الأقل للأعلى',
        'price-desc': 'السعر: من الأعلى للأقل',
      },
    },
    productModal: {
      sizeLabel: 'حجم العبوة',
      quantityLabel: 'الكمية',
      longevityLabel: 'الثبات',
      longevitySuffix: 'ساعة',
      pyramidTitle: 'الهرم العطري',
      topNotes: 'مقدمة العطر',
      heartNotes: 'قلب العطر',
      baseNotes: 'قاعدة العطر',
      saveToWishlist: 'حفظ في المفضلة',
      savedToWishlist: 'محفوظ في المفضلة',
      freeShippingNote: 'تركيبة أصلية صُنعت في الإمارات · الشحن خلال 24 ساعة',
    },
    spotlight: {
      kicker: 'الأكثر طلباً',
      title: 'فريز',
      body: 'نفحة من الصفاء الجليدي حيث يلتقي البرغموت الحيوي والنعناع المنعش بقلب نابض من الزنجبيل والميرمية، ليستقر بهدوء على قاعدة نقية من خشب الأرز والعنبر المعدني.',
      topLabel: 'المقدمة',
      heartLabel: 'القلب',
      baseLabel: 'القاعدة',
    },
    heritage: {
      kicker: 'عن ريفز',
      title: 'حوار متناغم بين الأسواق العريقة والمدن الحديثة',
      body: 'يمزج خبراؤنا العود المختار بعناية مع الزهور الفرنسية والعنبر الراتنجي في لوحة عطرية تحترم تراث العطور الشرقية وتواكب الاستخدام اليومي المعاصر، بثبات وفوحان يليق بكل الأجواء.',
      stats: [
        { value: '25%', label: 'تركيز زيت الإكستريت' },
        { value: '+12 ساعة', label: 'متوسط ثبات العطر' },
        { value: '6', label: 'عملات عالمية مدعومة' },
      ],
    },
    cart: {
      title: 'حقيبة التسوّق',
      emptyTitle: 'حقيبتك فارغة حالياً',
      emptySubtitle: 'استكشف عطور العود والعنبر والنوتات المنعشة لاختيار عطرك القادم.',
      continueShopping: 'متابعة التسوّق',
      freeShippingUnlocked: 'تهانينا! لقد حصلت على شحن سريع مجاني.',
      freeShippingRemaining: (amount) => `أضف بقيمة ${amount} للحصول على شحن مجاني.`,
      promoLabel: 'رمز الخصم (جرّب RIIFFS10)',
      promoPlaceholder: 'أدخل الرمز',
      applyPromo: 'تطبيق',
      promoApplied: 'تم تطبيق RIIFFS10 — خصم 10% على طلبك.',
      promoInvalid: 'رمز غير صالح. جرّب RIIFFS10 للحصول على خصم 10%.',
      promoRemove: 'إزالة الرمز',
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم (10%)',
      shipping: 'الشحن',
      free: 'مجاني',
      total: 'الإجمالي',
      proceedToCheckout: 'إتمام الطلب',
      backToBag: 'العودة للحقيبة',
      checkoutTitle: 'بيانات التوصيل',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      address: 'عنوان التوصيل',
      city: 'المدينة',
      postalCode: 'الرمز البريدي',
      paymentMethod: 'طريقة الدفع',
      codLabel: 'الدفع عند الاستلام',
      codHint: 'ادفع نقداً عند وصول الطلب إلى باب منزلك.',
      cardLabel: 'البطاقة / الدفع الرقمي',
      cardHint: 'تأكيد طلب تجريبي بدون خصم فعلي.',
      placeOrder: 'تأكيد الطلب',
      orderConfirmedTitle: 'تم تأكيد طلبك',
      orderConfirmedSubtitle: (num) => `تم استلام الطلب رقم ${num} وجارٍ تجهيزه للشحن.`,
      receiptCustomer: 'العنوان',
      receiptItems: 'ملخص الطلب',
      receiptPayment: 'الدفع',
    },
    wishlist: {
      title: 'العطور المحفوظة',
      emptyTitle: 'لا توجد عطور محفوظة بعد',
      emptySubtitle: 'اضغط على رمز القلب على أي عطر لتكوين قائمتك الخاصة.',
    },
    footer: {
      tagline: 'عطور عربية وعصرية فاخرة تمت تعبئتها في دولة الإمارات العربية المتحدة.',
      collectionsHeading: 'المجموعات',
      houseHeading: 'الدار',
      visitHeading: 'التواصل والمنشأ',
      aboutLink: 'تراثنا',
      shippingLink: 'سياسة الشحن',
      returnsLink: 'الاستبدال والاسترجاع',
      privacyLink: 'سياسة الخصوصية',
      dubaiOrigin: 'صُنع وعُبئ في الإمارات العربية المتحدة',
      mumbaiLine: 'طريق بيلاسيس، مومباي سنترال — 400008',
      emailLine: 'support@riiffs-atelier.example',
      preferencesHeading: 'العملة واللغة',
      copyright: '© 2026 ريفز بارفيومز. جميع الحقوق محفوظة.',
    },
    validation: {
      fullName: 'يرجى إدخال الاسم الكامل.',
      email: 'يرجى إدخال بريد إلكتروني صحيح.',
      phone: 'يرجى إدخال رقم هاتف صحيح.',
      address: 'يرجى إدخال عنوان التوصيل.',
      city: 'يرجى إدخال المدينة.',
      postalCode: 'يرجى إدخال الرمز البريدي.',
    },
    toast: {
      addedToBag: (name) => `تمت إضافة ${name} إلى الحقيبة`,
      savedWishlist: (name) => `تم حفظ ${name} في المفضلة`,
      removedWishlist: (name) => `تمت إزالة ${name} من المفضلة`,
    },
  },
};
