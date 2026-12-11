export type ProductFilter =
  | 'all'
  | 'featured'
  | 'new'
  | 'sale'
  | 'cheapest'
  | 'boys'
  | 'girls'
  | 'party'
  | 'autumn'
  | 'street';

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  gender: 'boys' | 'girls' | 'unisex';
  genderLabel: string;
  occasions: Array<'party' | 'autumn' | 'street' | 'play'>;
  price: number;
  oldPrice?: number;
  image: string;
  colorName: string;
  colorHex: string;
  extraColorsCount: number;
  fabric: string;
  description: string;
  sizes: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  isOnSale?: boolean;
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  handle: string;
  likes: string;
}

export const GENDER_MEDIA = {
  boy: '/src/assets/images/kid_boy_casual_1796978799372.jpg',
  girl: '/src/assets/images/kid_girl_casual_1796978803422.jpg',
  editorialYellow: '/src/assets/images/kid_yellow_editorial_1796978800934.jpg',
  autumnBoy: '/src/assets/images/kid_autumn_knit_boy_1796982125483.jpg',
  partyGirl: '/src/assets/images/kid_party_girl_editorial_1796982145051.jpg',
};

/**
 * لیست کامل محصولات ویترین و جستجو
 * هر زمان تصاویر واقعی فروشگاهتان آماده شد، کافی است آدرس فیلد image را تغییر دهید.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'kd-party-cardigan-set',
    code: 'KD-201',
    name: 'ژاکت بافت رزپاستلی و پیراهن لینن',
    gender: 'girls',
    genderLabel: 'دخترانه',
    occasions: ['party', 'autumn'],
    price: 1780000,
    oldPrice: 2050000,
    image: '/src/assets/images/kid_party_girl_editorial_1796982145051.jpg',
    colorName: 'صورتی چرک و کرم',
    colorHex: '#C79299',
    extraColorsCount: 2,
    fabric: 'بافت ۱۰۰٪ نخ پنبه لطیف + پیراهن لینن تنفس‌پذیر',
    description:
      'ست ظریف و راحت مخصوص مهمانی‌ها، تولد و عکاسی کودک؛ نرم روی پوست و بدون ایجاد حساسیت.',
    sizes: ['۲–۳ سال', '۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isFeatured: true,
    isNew: true,
    isOnSale: true,
  },
  {
    id: 'kd-autumn-stripe-knit',
    code: 'KD-202',
    name: 'پلیور راه‌راه آجری و شلوار مخمل کبریتی',
    gender: 'boys',
    genderLabel: 'پسرانه',
    occasions: ['autumn', 'play'],
    price: 1620000,
    image: '/src/assets/images/kid_autumn_knit_boy_1796982125483.jpg',
    colorName: 'آجری و سرمه‌ای',
    colorHex: '#C86D48',
    extraColorsCount: 3,
    fabric: 'پلیور پنبه‌ای پاییزه + کبریتی ریز نرم و مقاوم',
    description:
      'انتخابی گرم و پرانرژی برای روزهای خنک پاییز و گردش‌های خانوادگی.',
    sizes: ['۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isFeatured: true,
    isNew: true,
  },
  {
    id: 'kd-smile-sky-set',
    code: 'KD-203',
    name: 'ست دورس آبی و جاگر مرجانی اسمایل',
    gender: 'girls',
    genderLabel: 'دخترانه',
    occasions: ['play', 'street'],
    price: 1490000,
    oldPrice: 1720000,
    image: '/src/assets/images/kid_girl_casual_1796978803422.jpg',
    colorName: 'آبی آسمانی و مرجانی',
    colorHex: '#E85D4A',
    extraColorsCount: 2,
    fabric: 'دورس دو‌نخ پنبه ارگانیک فوق‌العاده لطیف',
    description:
      'ست رنگارنگ و شاد دخترانه با کش کمر نرم و آزادی حرکت کامل برای بازی و دویدن.',
    sizes: ['۲–۳ سال', '۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isFeatured: true,
    isOnSale: true,
  },
  {
    id: 'kd-red-plaid-shirt',
    code: 'KD-101',
    name: 'پیراهن چهارخونه قرمز کلاسیک',
    gender: 'boys',
    genderLabel: 'پسرانه',
    occasions: ['autumn', 'street'],
    price: 1280000,
    oldPrice: 1490000,
    image: '/src/assets/images/kid_model_red_plaid_1796978799132.jpg',
    colorName: 'قرمز و مشکی',
    colorHex: '#C92A2A',
    extraColorsCount: 2,
    fabric: '۱۰۰٪ نخ پنبه فلانل نرم و ضدحساسیت',
    description:
      'پیراهن چهارخونه محبوب و خوش‌تن‌خور که هم به‌تنهایی و هم روی تیشرت جلوه‌ای فوق‌العاده دارد.',
    sizes: ['۲–۳ سال', '۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isFeatured: true,
    isOnSale: true,
  },
  {
    id: 'kd-wild-free-set',
    code: 'KD-205',
    name: 'ست سویشرت طوسی و شلوار کتان وایلد',
    gender: 'boys',
    genderLabel: 'پسرانه',
    occasions: ['play', 'autumn'],
    price: 1580000,
    image: '/src/assets/images/kid_boy_casual_1796978799372.jpg',
    colorName: 'طوسی و خاکی',
    colorHex: '#9BA0A6',
    extraColorsCount: 1,
    fabric: 'سویشرت پنبه‌ای نرم + جاگر کتان کشی مقاوم',
    description:
      'ساخته شده برای پریدن در چاله‌های آب و بازی‌های بی‌پایان در پارک.',
    sizes: ['۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isNew: true,
  },
  {
    id: 'kd-urban-black-tee',
    code: 'KD-102',
    name: 'تی‌شرت طوسی و مشکی URBAN',
    gender: 'unisex',
    genderLabel: 'یونیسکس',
    occasions: ['street', 'play'],
    price: 890000,
    image: '/src/assets/images/kid_model_black_tee_1796978799404.jpg',
    colorName: 'ذغالی گرافیکی',
    colorHex: '#252627',
    extraColorsCount: 3,
    fabric: 'پنبه سوپرشانه ۲۲۰ گرم با چاپ مقاوم',
    description:
      'تی‌شرت اورسایز پرطرفدار با تایپوگرافی مرجانی برای استایل خیابانی روزمره.',
    sizes: ['۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isFeatured: true,
  },
  {
    id: 'kd-cream-hoodie',
    code: 'KD-103',
    name: 'هودی کرم مینیمال',
    gender: 'unisex',
    genderLabel: 'یونیسکس',
    occasions: ['party', 'autumn', 'street'],
    price: 1450000,
    image: '/src/assets/images/kid_model_cream_hoodie_1796978796826.jpg',
    colorName: 'کرم وانیلی',
    colorHex: '#E3D5C1',
    extraColorsCount: 2,
    fabric: 'دورس سه‌نخ پنبه لطیف بدون پرزدهی',
    description:
      'مینیمال، گرم و خوش‌فرم؛ به‌راحتی با انواع شلوارک، جین و کتان ست می‌شود.',
    sizes: ['۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    isNew: true,
  },
  {
    id: 'kd-future-sweater',
    code: 'KD-208',
    name: 'پلیور بافت کرم فیوچر ادیشن',
    gender: 'unisex',
    genderLabel: 'یونیسکس',
    occasions: ['party', 'autumn'],
    price: 1390000,
    oldPrice: 1650000,
    image: '/src/assets/images/kid_yellow_editorial_1796978800934.jpg',
    colorName: 'شیری بافت',
    colorHex: '#EDE5D8',
    extraColorsCount: 1,
    fabric: 'بافت پنبه ریز لطیف بدون ایجاد خارش',
    description:
      'پلیور بافت سبک و شیک مناسب مهمانی‌های عصرگاهی و روزهای خنک سال.',
    sizes: ['۲–۳ سال', '۳–۴ سال', '۵–۶ سال', '۷–۸ سال'],
    isOnSale: true,
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/src/assets/images/kid_yellow_editorial_1796978800934.jpg',
    caption: 'خنده‌های بی‌بهانه در استودیو زرد کودکانه',
    handle: '@kids.studio',
    likes: '۱,۲۴۰',
  },
  {
    id: 'ig-2',
    image: '/src/assets/images/kid_party_girl_editorial_1796982145051.jpg',
    caption: 'ست مهمانی صورتی چرک و لینن کرم برای روزهای خاص',
    handle: '@kids.studio',
    likes: '۹۸۵',
  },
  {
    id: 'ig-3',
    image: '/src/assets/images/kid_autumn_knit_boy_1796982125483.jpg',
    caption: 'رنگ‌های گرم پاییز با بافت آجری و کبریتی نرم',
    handle: '@kids.studio',
    likes: '۱,۱۱۰',
  },
  {
    id: 'ig-4',
    image: '/src/assets/images/kid_girl_casual_1796978803422.jpg',
    caption: 'دوز روزانه رنگ و انرژی برای پارک و بازی',
    handle: '@kids.studio',
    likes: '۸۷۶',
  },
];
