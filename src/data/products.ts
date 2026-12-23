import { IMAGES } from './images';

export type ProductFilter =
  | 'all'
  | 'featured'
  | 'new'
  | 'sale'
  | 'cheapest'
  | 'boys'
  | 'girls'
  | 'accessories'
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
  boy: IMAGES.boyCasual,
  girl: IMAGES.girlCasual,
  editorialYellow: IMAGES.yellowEditorial,
  autumnBoy: IMAGES.autumnKnitBoy,
  partyGirl: IMAGES.partyGirlEditorial,
};

/**
 * لیست کامل محصولات ویترین و جستجو
 * هر زمان تصاویر واقعی فروشگاهتان آماده شد، کافی است آدرس فیلد image را تغییر دهید.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'kd-beanie-wool-hat',
    code: 'KD-301',
    name: 'کلاه بافتنی پوم‌پوم رنگی و شال‌گردن ست',
    gender: 'unisex',
    genderLabel: 'اکسسوری و کلاه',
    occasions: ['autumn', 'play'],
    price: 680000,
    oldPrice: 850000,
    image: IMAGES.autumnKnitBoy,
    colorName: 'خردلی و کرم',
    colorHex: '#F4C430',
    extraColorsCount: 3,
    fabric: 'پشم نرم ضدحساسیت با آستر لطیف نخی',
    description: 'کلاه گرم و شیک پوم‌پوم‌دار به همراه شال‌گردن ست برای محافظت کامل در روزهای سرد پاییزه و زمستانه.',
    sizes: ['سایز ۱ (۱–۳ سال)', 'سایز ۲ (۴–۷ سال)', 'سایز ۳ (۸–۱۲ سال)'],
    isFeatured: true,
    isNew: true,
    isOnSale: true,
  },
  {
    id: 'kd-sun-bucket-hat',
    code: 'KD-302',
    name: 'کلاه باکت کتان دوطرفه طرح فانتزی',
    gender: 'unisex',
    genderLabel: 'اکسسوری و کلاه',
    occasions: ['street', 'play'],
    price: 540000,
    image: IMAGES.modelBlackTee,
    colorName: 'کرم و سبز زیتونی',
    colorHex: '#A3B18B',
    extraColorsCount: 2,
    fabric: '۱۰۰٪ کتان ارگانیک تنفس‌پذیر',
    description: 'کلاه آفتابگیر دوطرفه مناسب بازی در فضای باز، پارک و مسافرت‌های تابستانی و بهاره.',
    sizes: ['سایز نوپا (۱–۳ سال)', 'سایز کودک (۴–۸ سال)'],
    isNew: true,
  },
  {
    id: 'kd-party-cardigan-set',
    code: 'KD-201',
    name: 'ژاکت بافت رزپاستلی و پیراهن لینن',
    gender: 'girls',
    genderLabel: 'دخترانه',
    occasions: ['party', 'autumn'],
    price: 1780000,
    oldPrice: 2050000,
    image: IMAGES.partyGirlEditorial,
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
    image: IMAGES.autumnKnitBoy,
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
    image: IMAGES.girlCasual,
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
    image: IMAGES.modelRedPlaid,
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
    image: IMAGES.boyCasual,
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
    image: IMAGES.modelBlackTee,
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
    image: IMAGES.modelCreamHoodie,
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
    image: IMAGES.yellowEditorial,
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
    image: IMAGES.yellowEditorial,
    caption: 'خنده‌های بی‌بهانه در استودیو زرد کودکانه',
    handle: '@kids.studio',
    likes: '۱,۲۴۰',
  },
  {
    id: 'ig-2',
    image: IMAGES.partyGirlEditorial,
    caption: 'ست مهمانی صورتی چرک و لینن کرم برای روزهای خاص',
    handle: '@kids.studio',
    likes: '۹۸۵',
  },
  {
    id: 'ig-3',
    image: IMAGES.autumnKnitBoy,
    caption: 'رنگ‌های گرم پاییز با بافت آجری و کبریتی نرم',
    handle: '@kids.studio',
    likes: '۱,۱۱۰',
  },
  {
    id: 'ig-4',
    image: IMAGES.girlCasual,
    caption: 'دوز روزانه رنگ و انرژی برای پارک و بازی',
    handle: '@kids.studio',
    likes: '۸۷۶',
  },
];
