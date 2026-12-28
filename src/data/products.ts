import { Product } from '../types';

export const HERO_CAMPAIGN_IMAGE = '/src/assets/images/hero_riiffs_campaign_1798453246949.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'royal-tobacco-oud',
    slug: 'royal-tobacco-oud',
    name: {
      en: 'Royal Tobacco Oud',
      ar: 'رويال توباكو عود',
    },
    subtitle: {
      en: 'Smoked Agarwood & Spiced Leather',
      ar: 'عود مدخّن وجلد متبّل',
    },
    category: 'men',
    isPrive: true,
    isBestseller: true,
    primaryNote: 'oud',
    concentration: {
      en: 'Extrait de Parfum',
      ar: 'إكستريت دو بارفان',
    },
    longevityHours: '12+',
    priceInr: 2519,
    compareAtInr: 2799,
    tag: {
      en: '10% off',
      ar: 'خصم 10%',
    },
    description: {
      en: 'A commanding composition built around aged Assamese oud, warm roasted tobacco leaf, and dark saffron. Crafted for crisp evenings and lingering presence.',
      ar: 'توليفة مهيبة ترتكز على عود آسام المعتّق، أوراق التبغ المحمّص الدافئ، والزعفران الداكن. صُممت لأمسيات هادئة وحضور لا يُنسى.',
    },
    notes: {
      top: [
        { en: 'Saffron', ar: 'زعفران' },
        { en: 'Cardamom', ar: 'هيل' },
        { en: 'Black Pepper', ar: 'فلفل أسود' },
      ],
      heart: [
        { en: 'Roasted Tobacco', ar: 'تبغ محمّص' },
        { en: 'Smoked Leather', ar: 'جلد مدخّن' },
        { en: 'Incense', ar: 'بخور' },
      ],
      base: [
        { en: 'Aged Oud', ar: 'عود معتّق' },
        { en: 'Ambergris', ar: 'عنبر' },
        { en: 'Sandalwood', ar: 'خشب الصندل' },
      ],
    },
    image: '/src/assets/images/perfume_oud_obsidian_1798453247747.jpg',
    fallbackGradient: 'from-[#2A2118] via-[#4A3722] to-[#1A1510]',
  },
  {
    id: 'golden-elixir-crimson',
    slug: 'golden-elixir-crimson',
    name: {
      en: 'Golden Elixir Crimson',
      ar: 'غولدن إلكسير كريمسون',
    },
    subtitle: {
      en: 'Saffron Amber & Dark Cherry',
      ar: 'عنبر الزعفران والكرز الداكن',
    },
    category: 'unisex',
    isPrive: true,
    isBestseller: false,
    primaryNote: 'amber',
    concentration: {
      en: 'Extrait de Parfum',
      ar: 'إكستريت دو بارفان',
    },
    longevityHours: '10+',
    priceInr: 4799,
    tag: {
      en: 'New',
      ar: 'جديد',
    },
    description: {
      en: 'Radiant blood orange and ruby cherry soften into toasted almond and resinous amber. A velvet unisex elixir balanced between luminous sweetness and dry cedar.',
      ar: 'نفحات البرتقال الأحمر والكرز الياقوتي تنساب نحو اللوز المحمّص والعنبر الراتنجي. إكسير مخملي للجنسين يجمع بين الحلاوة المشرقة وخشب الأرز الجاف.',
    },
    notes: {
      top: [
        { en: 'Dark Cherry', ar: 'كرز داكن' },
        { en: 'Blood Orange', ar: 'برتقال أحمر' },
        { en: 'Pink Pepper', ar: 'فلفل وردي' },
      ],
      heart: [
        { en: 'Cinnamon Bark', ar: 'لحاء القرفة' },
        { en: 'Damask Rose', ar: 'ورد دمشقي' },
        { en: 'Toasted Almond', ar: 'لوز محمّص' },
      ],
      base: [
        { en: 'Resinous Amber', ar: 'عنبر راتنجي' },
        { en: 'Labdanum', ar: 'لابدانوم' },
        { en: 'Cashmere Wood', ar: 'خشب الكشمير' },
      ],
    },
    image: '/src/assets/images/perfume_crimson_amber_1798453249136.jpg',
    fallbackGradient: 'from-[#4D0F18] via-[#7E1B26] to-[#2B080D]',
  },
  {
    id: 'momento-liquid-gold',
    slug: 'momento-liquid-gold',
    name: {
      en: 'Momento Liquid Gold',
      ar: 'مومينتو ليكويد جولد',
    },
    subtitle: {
      en: 'Spun Caramel & Tonka Bean',
      ar: 'كراميل دافئ وحبوب التونكا',
    },
    category: 'unisex',
    isPrive: false,
    isBestseller: true,
    primaryNote: 'gourmand',
    concentration: {
      en: 'Eau de Parfum',
      ar: 'أو دو بارفان',
    },
    longevityHours: '10+',
    priceInr: 3499,
    compareAtInr: 3899,
    tag: {
      en: 'Bestseller',
      ar: 'الأكثر مبيعاً',
    },
    description: {
      en: 'Warm honeyed bergamot meets velvety caramel, roasted tonka bean, and golden vanilla pod. Designed to feel radiant from first spray through midnight.',
      ar: 'برغموت بالعسل الدافئ يلتقي بالكراميل المخملي، حبوب التونكا المحمّصة، والفانيليا الذهبية. صُمم ليمنحك إشراقة متجددة من الرشة الأولى وحتى منتصف الليل.',
    },
    notes: {
      top: [
        { en: 'Honeyed Bergamot', ar: 'برغموت بالعسل' },
        { en: 'Mandarin Peel', ar: 'قشر اليوسفي' },
        { en: 'Nutmeg', ar: 'جوزة الطيب' },
      ],
      heart: [
        { en: 'Spun Caramel', ar: 'كراميل ذهبي' },
        { en: 'Jasmine Sambac', ar: 'ياسمين سامباك' },
        { en: 'Orange Blossom', ar: 'زهر البرتقال' },
      ],
      base: [
        { en: 'Madagascar Vanilla', ar: 'فانيليا مدغشقر' },
        { en: 'Tonka Bean', ar: 'حبوب التونكا' },
        { en: 'Golden Musk', ar: 'مسك ذهبي' },
      ],
    },
    image: '/src/assets/images/perfume_liquid_gold_1798453249280.jpg',
    fallbackGradient: 'from-[#6B5020] via-[#9C7A3C] to-[#3B2A10]',
  },
  {
    id: 'samah-pearl',
    slug: 'samah-pearl',
    name: {
      en: 'Samah Pearl',
      ar: 'سماح بيرل',
    },
    subtitle: {
      en: 'White Peony & Cashmere Musk',
      ar: 'فاوانيا بيضاء ومسك الكشمير',
    },
    category: 'women',
    isPrive: false,
    isBestseller: true,
    primaryNote: 'floral',
    concentration: {
      en: 'Eau de Parfum',
      ar: 'أو دو بارفان',
    },
    longevityHours: '9+',
    priceInr: 3959,
    compareAtInr: 4399,
    tag: {
      en: '10% off',
      ar: 'خصم 10%',
    },
    description: {
      en: 'Luminous pear blossom and airy white peony rest softly over powdery iris and skin-warm white musk. Delicate yet effortlessly unmistakable.',
      ar: 'أزهار الكمثرى المشرقة والفاوانيا البيضاء الهوائية تستقر برقة فوق السوسن المخملي والمسك الأبيض الدافئ. عطر ناعم لكنه واضح الحضور.',
    },
    notes: {
      top: [
        { en: 'Pear Blossom', ar: 'زهر الكمثرى' },
        { en: 'Lychee', ar: 'ليتشي' },
        { en: 'Neroli', ar: 'نيرولي' },
      ],
      heart: [
        { en: 'White Peony', ar: 'فاوانيا بيضاء' },
        { en: 'Turkish Rose', ar: 'ورد تركي' },
        { en: 'Iris Butter', ar: 'زبدة السوسن' },
      ],
      base: [
        { en: 'Cashmere Musk', ar: 'مسك الكشمير' },
        { en: 'Soft Sandalwood', ar: 'خشب صندل ناعم' },
        { en: 'Amberwood', ar: 'خشب العنبر' },
      ],
    },
    image: '/src/assets/images/perfume_rose_pearl_1798453248405.jpg',
    fallbackGradient: 'from-[#8D6E6B] via-[#C6ABA6] to-[#5E4745]',
  },
  {
    id: 'freeze',
    slug: 'freeze',
    name: {
      en: 'Freeze',
      ar: 'فريز',
    },
    subtitle: {
      en: 'Arctic Bergamot & Cedarwood',
      ar: 'برغموت جليدي وخشب الأرز',
    },
    category: 'men',
    isPrive: false,
    isBestseller: true,
    primaryNote: 'fresh',
    concentration: {
      en: 'Eau de Parfum',
      ar: 'أو دو بارفان',
    },
    longevityHours: '8+',
    priceInr: 2610,
    compareAtInr: 2900,
    tag: {
      en: 'Signature',
      ar: 'العطر الأيقوني',
    },
    description: {
      en: 'A breath of arctic freshness where zesty bergamot and crisp spearmint meet an icy heart of ginger and sage, settling into clean cedarwood and mineral amber.',
      ar: 'نسمة من الانتعاش الجليدي حيث يلتقي البرغموت الحيوي والنعناع المنعش بقلب بارد من الزنجبيل والميرمية، ليستقر على قاعدة نقية من خشب الأرز والعنبر المعدني.',
    },
    notes: {
      top: [
        { en: 'Bergamot', ar: 'برغموت' },
        { en: 'Crisp Spearmint', ar: 'نعناع منعش' },
        { en: 'Sea Salt', ar: 'ملح البحر' },
      ],
      heart: [
        { en: 'Cool Ginger', ar: 'زنجبيل بارد' },
        { en: 'Clary Sage', ar: 'ميرمية' },
        { en: 'Blue Lavender', ar: 'خزامى زرقاء' },
      ],
      base: [
        { en: 'Cedarwood', ar: 'خشب الأرز' },
        { en: 'White Vetiver', ar: 'نجيل الهند الأبيض' },
        { en: 'Mineral Amber', ar: 'عنبر معدني' },
      ],
    },
    image: '/src/assets/images/perfume_freeze_arctic_1798453249319.jpg',
    fallbackGradient: 'from-[#28485A] via-[#4D778E] to-[#1A2F3B]',
  },
  {
    id: 'lunar-pulse-duo',
    slug: 'lunar-pulse-duo',
    name: {
      en: 'Lunar Pulse & Blush Duo',
      ar: 'ثنائي لونار بالس وبلاش',
    },
    subtitle: {
      en: 'Collector Extrait Coffret',
      ar: 'طقم إكستريت لهواة التميّز',
    },
    category: 'prive',
    isPrive: true,
    isBestseller: false,
    primaryNote: 'amber',
    concentration: {
      en: 'Extrait de Parfum Set',
      ar: 'مجموعة إكستريت دو بارفان',
    },
    longevityHours: '14+',
    priceInr: 9499,
    tag: {
      en: 'Limited',
      ar: 'إصدار محدود',
    },
    description: {
      en: 'Our flagship midnight-and-ember pairing: Lunar Pulse opens with electric juniper and blue incense, while Lunar Blush wraps smoked amber in saffron rose.',
      ar: 'ثنائيتنا الأبرز التي تجمع الليل والجمر: يفتتح لونار بالس بنفحات العرعر والبخور الأزرق، بينما يغلف لونار بلاش العنبر المدخن بورد الزعفران.',
    },
    notes: {
      top: [
        { en: 'Electric Juniper', ar: 'عرعر منعش' },
        { en: 'Saffron Mist', ar: 'رذاذ الزعفران' },
        { en: 'Cardamom', ar: 'هيل' },
      ],
      heart: [
        { en: 'Blue Incense', ar: 'بخور أزرق' },
        { en: 'Velvet Rose', ar: 'ورد مخملي' },
        { en: 'Iris Root', ar: 'جذور السوسن' },
      ],
      base: [
        { en: 'Black Amber', ar: 'عنبر أسود' },
        { en: 'Guaiac Wood', ar: 'خشب الغاياك' },
        { en: 'Smoked Vanilla', ar: 'فانيليا مدخنة' },
      ],
    },
    image: HERO_CAMPAIGN_IMAGE,
    imageObjectPosition: '22% 50%',
    fallbackGradient: 'from-[#141A3A] via-[#4C1A12] to-[#111111]',
  },
];

export const FREEZE_PRODUCT_ID = 'freeze';
