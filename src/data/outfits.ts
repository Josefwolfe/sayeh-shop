export interface OutfitItem {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  price: number;
  oldPrice?: number;
  fabric: string;
  description: string;
  sizes: string[];
  colorName: string;
  colorHex: string;
  /** تصویر تمام‌قد مدل با این لباس — برای جایگزینی با PNG دوربری‌شده خودتان این مسیر را عوض کنید */
  modelImage: string;
  /** تصویر کوچک کارت لباس در پنل «بکش و بنداز روی پسرک!» (قابل جایگزینی با PNG جداگانه لباس) */
  garmentThumb: string;
  /** نحوه کراپ تصویر کوچک در صورت استفاده از تصویر مدل تا زمان قرار دادن PNG جداگانه */
  thumbObjectPosition?: string;
}

/**
 * آرایه ساختاریافته لباس‌های بخش پرو تعاملی هیرو
 * جایگزینی با تصاویر PNG دوربری‌شده واقعی شما تنها با تغییر مسیرهای modelImage و garmentThumb انجام می‌شود.
 */
export const OUTFITS: OutfitItem[] = [
  {
    id: 'red-plaid-shirt',
    code: 'KD-101',
    name: 'پیراهن چهارخونه قرمز',
    shortLabel: 'چهارخونه قرمز',
    price: 1280000,
    oldPrice: 1490000,
    fabric: '۱۰۰٪ نخ پنبه فلانل نرم و ضدحساسیت',
    description:
      'پیراهن چهارخونه کلاسیک با بافت لطیف پنبه‌ای، مناسب استایل لایه‌لایه روی تیشرت برای پاییز و روزهای خنک.',
    sizes: ['۲–۳ سال', '۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    colorName: 'قرمز و مشکی',
    colorHex: '#C92A2A',
    modelImage: '/src/assets/images/kid_model_red_plaid_1796978799132.jpg',
    garmentThumb: '/src/assets/images/kid_model_red_plaid_1796978799132.jpg',
    thumbObjectPosition: '50% 34%',
  },
  {
    id: 'black-graphic-tee',
    code: 'KD-102',
    name: 'تی‌شرت طوسی و مشکی URBAN',
    shortLabel: 'تی‌شرت گرافیکی',
    price: 890000,
    fabric: 'پنبه سوپرشانه ۲۲۰ گرم با چاپ مقاوم در برابر شستشو',
    description:
      'تی‌شرت اورسایز گرافیکی با تایپوگرافی مرجانی پرانرژی؛ فوق‌العاده راحت برای دویدن، بازی و استایل خیابانی کوچولوها.',
    sizes: ['۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    colorName: 'ذغالی گرافیکی',
    colorHex: '#252627',
    modelImage: '/src/assets/images/kid_model_black_tee_1796978799404.jpg',
    garmentThumb: '/src/assets/images/kid_model_black_tee_1796978799404.jpg',
    thumbObjectPosition: '50% 36%',
  },
  {
    id: 'cream-minimal-hoodie',
    code: 'KD-103',
    name: 'هودی کرم مینیمال',
    shortLabel: 'هودی کرم',
    price: 1450000,
    fabric: 'دورس سه‌نخ پنبه لطیف بدون پرزدهی',
    description:
      'هودی کرم مینیمال با تن‌خور آزاد و کلاه نرم دولایه؛ انتخاب همیشگی برای گردش‌های عصرگاهی و مهمانی‌های صمیمی.',
    sizes: ['۳–۴ سال', '۵–۶ سال', '۷–۸ سال', '۹–۱۰ سال'],
    colorName: 'کرم وانیلی',
    colorHex: '#E3D5C1',
    modelImage: '/src/assets/images/kid_model_cream_hoodie_1796978796826.jpg',
    garmentThumb: '/src/assets/images/kid_model_cream_hoodie_1796978796826.jpg',
    thumbObjectPosition: '50% 35%',
  },
];

export const MARQUEE_ITEMS = [
  'Made for running',
  'A little bit wild',
  'Super comfy',
  'Full of joy',
  'Little people, big personalities',
];

export function formatToman(price: number): string {
  return `${price.toLocaleString('fa-IR')} تومان`;
}
