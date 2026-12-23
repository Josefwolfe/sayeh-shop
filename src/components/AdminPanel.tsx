import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  LayoutDashboard,
  Package,
  ShoppingBag,
  FileText,
  Settings,
  Plus,
  Trash2,
  Edit3,
  Users,
  DollarSign,
  Save,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Tag,
  BookOpen,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { ProductItem } from '../data/products';
import { formatToman } from '../data/outfits';
import { IMAGES } from '../data/images';
import { BLOG_POSTS, BlogPost } from './BlogSection';

export interface OrderItem {
  id: string;
  trackingCode: string;
  customerPhone: string;
  itemsSummary: string;
  totalPrice: number;
  status: 'pending' | 'processing' | 'delivered' | 'cancelled';
  date: string;
}

interface AdminPanelProps {
  open: boolean;
  onClose: () => void;
  products: ProductItem[];
  onUpdateProducts: (products: ProductItem[]) => void;
  orders: OrderItem[];
  onUpdateOrders: (orders: OrderItem[]) => void;
}

const SALES_CHART_DATA = [
  { name: 'شنبه', فروش: 4200000 },
  { name: 'یکشنبه', فروش: 5800000 },
  { name: 'دوشنبه', فروش: 7400000 },
  { name: 'سه‌شنبه', فروش: 6100000 },
  { name: 'چهارشنبه', فروش: 8900000 },
  { name: 'پنج‌شنبه', فروش: 11500000 },
  { name: 'جمعه', فروش: 14200000 },
];

const POPULAR_PRODUCTS_CHART = [
  { name: 'پیراهن چهارخونه', تعداد: 42 },
  { name: 'هودی کرم', تعداد: 38 },
  { name: 'ژاکت رزپاستلی', تعداد: 31 },
  { name: 'تی‌شرت URBAN', تعداد: 27 },
  { name: 'ست دورس آبی', تعداد: 24 },
];

export function AdminPanel({
  open,
  onClose,
  products,
  onUpdateProducts,
  orders,
  onUpdateOrders,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'products' | 'content' | 'blog' | 'orders' | 'settings'
  >('dashboard');

  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  // New/Edit product form state with discount & color support
  const nameInputId = useId();
  const codeInputId = useId();
  const priceInputId = useId();
  const oldPriceInputId = useId();
  const genderInputId = useId();
  const imageInputId = useId();
  const colorNameInputId = useId();
  const colorHexInputId = useId();
  const fabricInputId = useId();
  const descInputId = useId();
  const sizesInputId = useId();

  const [formName, setFormName] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formPrice, setFormPrice] = useState(1450000);
  const [formOldPrice, setFormOldPrice] = useState('');
  const [formIsOnSale, setFormIsOnSale] = useState(false);
  const [formGender, setFormGender] = useState<'boys' | 'girls' | 'unisex'>('unisex');
  const [formGenderLabel, setFormGenderLabel] = useState('یونیسکس');
  const [formImage, setFormImage] = useState(IMAGES.modelCreamHoodie);
  const [formColorName, setFormColorName] = useState('کرم وانیلی');
  const [formColorHex, setFormColorHex] = useState('#E3D5C1');
  const [formFabric, setFormFabric] = useState('دورس سه‌نخ پنبه لطیف');
  const [formDescription, setFormDescription] = useState('لباس راحت و شیک برای روزهای شاد کودکانه.');
  const [formSizes, setFormSizes] = useState('۳–۴ سال, ۵–۶ سال, ۷–۸ سال');

  // Blog management state
  const [blogList, setBlogList] = useState<BlogPost[]>(BLOG_POSTS);
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogExcerpt, setNewBlogExcerpt] = useState('');

  // Content & Marquee state
  const [marqueeItems, setMarqueeItems] = useState([
    'Made for running',
    'A little bit wild',
    'Super comfy',
    'Full of joy',
    'Little people, big personalities',
  ]);
  const [newSlogan, setNewSlogan] = useState('');

  // Site Settings state
  const [siteTitle, setSiteTitle] = useState('فروشگاه اینترنتی لباس کودک');
  const [supportPhone, setSupportPhone] = useState('021 - 2204 8810');
  const [supportEmail, setSupportEmail] = useState('hello@kidsstudio.ir');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('2500000');

  const openAddModal = () => {
    setFormName('');
    setFormCode(`KD-${Math.floor(300 + Math.random() * 600)}`);
    setFormPrice(1490000);
    setFormOldPrice('');
    setFormIsOnSale(false);
    setFormGender('unisex');
    setFormGenderLabel('یونیسکس');
    setFormImage(IMAGES.modelCreamHoodie);
    setFormColorName('کرم وانیلی');
    setFormColorHex('#E3D5C1');
    setFormFabric('پنبه ارگانیک لطیف');
    setFormDescription('طراحی شده با استانداردهای بالا برای راحتی کودکان.');
    setFormSizes('۲–۳ سال, ۳–۴ سال, ۵–۶ سال, ۷–۸ سال');
    setIsAddingProduct(true);
    setEditingProduct(null);
  };

  const openEditModal = (product: ProductItem) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCode(product.code);
    setFormPrice(product.price);
    setFormOldPrice(product.oldPrice ? product.oldPrice.toString() : '');
    setFormIsOnSale(Boolean(product.isOnSale || product.oldPrice));
    setFormGender(product.gender);
    setFormGenderLabel(product.genderLabel);
    setFormImage(product.image);
    setFormColorName(product.colorName);
    setFormColorHex(product.colorHex);
    setFormFabric(product.fabric);
    setFormDescription(product.description);
    setFormSizes(product.sizes.join(', '));
    setIsAddingProduct(false);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const sizesArray = formSizes.split(',').map((s) => s.trim()).filter(Boolean);
    const parsedPrice = Number(formPrice);
    const parsedOldPrice = formOldPrice ? Number(formOldPrice) : undefined;

    if (isAddingProduct) {
      const newProduct: ProductItem = {
        id: `kd-${Date.now()}`,
        code: formCode,
        name: formName,
        gender: formGender,
        genderLabel: formGenderLabel,
        occasions: ['party', 'autumn', 'street'],
        price: parsedPrice,
        oldPrice: parsedOldPrice,
        isOnSale: formIsOnSale || Boolean(parsedOldPrice && parsedOldPrice > parsedPrice),
        image: formImage,
        colorName: formColorName,
        colorHex: formColorHex,
        extraColorsCount: 1,
        fabric: formFabric,
        description: formDescription,
        sizes: sizesArray.length ? sizesArray : ['۳–۴ سال', '۵–۶ سال'],
        isNew: true,
      };
      onUpdateProducts([newProduct, ...products]);
    } else if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...p,
              name: formName,
              code: formCode,
              price: parsedPrice,
              oldPrice: parsedOldPrice,
              isOnSale: formIsOnSale || Boolean(parsedOldPrice && parsedOldPrice > parsedPrice),
              gender: formGender,
              genderLabel: formGenderLabel,
              image: formImage,
              colorName: formColorName,
              colorHex: formColorHex,
              fabric: formFabric,
              description: formDescription,
              sizes: sizesArray.length ? sizesArray : p.sizes,
            }
          : p,
      );
      onUpdateProducts(updated);
    }

    setIsAddingProduct(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('آیا از حذف این محصول اطمینان دارید؟')) {
      onUpdateProducts(products.filter((p) => p.id !== id));
    }
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            dir="rtl"
            className="relative z-10 w-full max-w-6xl max-h-[92vh] bg-[#ECEEED] rounded-[32px] shadow-2xl border border-black/10 overflow-hidden flex flex-col"
          >
            {/* Top Navigation Bar */}
            <div className="bg-[#163024] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F4C430] text-[#163024] flex items-center justify-center font-bold shadow-xs">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black tracking-tight">
                    پنل مدیریت حرفه‌ای فروشگاه
                  </h2>
                  <p className="text-xs text-white/70">
                    مدیریت محصولات، تخفیف‌ها، وبلاگ، سفارش‌ها و نمودارهای آماری
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#F4C430]">
                  <Sparkles className="w-3.5 h-3.5" />
                  مدیر سیستم
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="بستن پنل"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Content Area with Sidebar Tabs */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
              {/* Sidebar Menu */}
              <div className="w-full md:w-64 bg-white border-l border-black/[0.06] p-4 flex md:flex-col gap-2 shrink-0 overflow-x-auto md:overflow-y-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'dashboard'
                      ? 'bg-[#163024] text-white shadow-md'
                      : 'text-[#5F6368] hover:bg-[#ECEEED] hover:text-[#1E1E1E]'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>داشبورد و نمودارها</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'products'
                      ? 'bg-[#163024] text-white shadow-md'
                      : 'text-[#5F6368] hover:bg-[#ECEEED] hover:text-[#1E1E1E]'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>محصولات و تخفیف‌ها ({products.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'content'
                      ? 'bg-[#163024] text-white shadow-md'
                      : 'text-[#5F6368] hover:bg-[#ECEEED] hover:text-[#1E1E1E]'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>مدیریت محتوا و بنرها</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('blog')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'blog'
                      ? 'bg-[#163024] text-white shadow-md'
                      : 'text-[#5F6368] hover:bg-[#ECEEED] hover:text-[#1E1E1E]'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>مدیریت وبلاگ و مقالات</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'orders'
                      ? 'bg-[#163024] text-white shadow-md'
                      : 'text-[#5F6368] hover:bg-[#ECEEED] hover:text-[#1E1E1E]'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>سفارش‌ها ({orders.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'settings'
                      ? 'bg-[#163024] text-white shadow-md'
                      : 'text-[#5F6368] hover:bg-[#ECEEED] hover:text-[#1E1E1E]'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>تنظیمات کامل سایت</span>
                </button>
              </div>

              {/* Dynamic Tab Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6">
                {/* 1. Dashboard Tab with Recharts */}
                {activeTab === 'dashboard' && (
                  <div className="space-y-6">
                    {/* Top Stat Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white rounded-3xl p-5 border border-black/[0.05] shadow-2xs space-y-2">
                        <div className="w-10 h-10 rounded-2xl bg-[#E85D4A]/10 text-[#E85D4A] flex items-center justify-center">
                          <Package className="w-5 h-5" />
                        </div>
                        <p className="text-xs text-[#5F6368] font-medium">کل محصولات فعال</p>
                        <p className="text-2xl font-black text-[#1E1E1E] tabular-nums">
                          {products.length.toLocaleString('fa-IR')}
                        </p>
                      </div>

                      <div className="bg-white rounded-3xl p-5 border border-black/[0.05] shadow-2xs space-y-2">
                        <div className="w-10 h-10 rounded-2xl bg-[#F4C430]/20 text-[#163024] flex items-center justify-center">
                          <ShoppingBag className="w-5 h-5" />
                        </div>
                        <p className="text-xs text-[#5F6368] font-medium">تعداد سفارش‌ها</p>
                        <p className="text-2xl font-black text-[#1E1E1E] tabular-nums">
                          {orders.length.toLocaleString('fa-IR')}
                        </p>
                      </div>

                      <div className="bg-white rounded-3xl p-5 border border-black/[0.05] shadow-2xs space-y-2">
                        <div className="w-10 h-10 rounded-2xl bg-[#163024]/10 text-[#163024] flex items-center justify-center">
                          <DollarSign className="w-5 h-5" />
                        </div>
                        <p className="text-xs text-[#5F6368] font-medium">فروش کل شبیه‌سازی‌شده</p>
                        <p className="text-xl font-black text-[#1E1E1E] tabular-nums">
                          {formatToman(totalRevenue)}
                        </p>
                      </div>

                      <div className="bg-white rounded-3xl p-5 border border-black/[0.05] shadow-2xs space-y-2">
                        <div className="w-10 h-10 rounded-2xl bg-[#4A90E2]/10 text-[#4A90E2] flex items-center justify-center">
                          <Users className="w-5 h-5" />
                        </div>
                        <p className="text-xs text-[#5F6368] font-medium">بازدیدکنندگان آنلاین</p>
                        <p className="text-2xl font-black text-[#1E1E1E] tabular-nums">
                          ۴۸ نفر
                        </p>
                      </div>
                    </div>

                    {/* Recharts Analytics Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Sales Trend Area Chart */}
                      <div className="lg:col-span-7 bg-white rounded-[28px] p-6 border border-black/[0.05] space-y-4 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-[#E85D4A]" />
                            <h3 className="text-base font-black text-[#1E1E1E]">
                              روند فروش هفتگی (تومان)
                            </h3>
                          </div>
                          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                            +۱۸٪ رشد نسبت به هفته قبل
                          </span>
                        </div>

                        <div className="h-[270px] w-full pt-2" dir="ltr">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={SALES_CHART_DATA}>
                              <defs>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#E85D4A" stopOpacity={0.35} />
                                  <stop offset="95%" stopColor="#E85D4A" stopOpacity={0.0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#ECEEED" />
                              <XAxis dataKey="name" stroke="#5F6368" fontSize={11} />
                              <YAxis stroke="#5F6368" fontSize={11} tickFormatter={(v) => `${v / 1000000}M`} />
                              <Tooltip
                                formatter={(val: any) => [formatToman(Number(val)), 'فروش']}
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                              />
                              <Area
                                type="monotone"
                                dataKey="فروش"
                                stroke="#E85D4A"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorSales)"
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Popular Products Bar Chart */}
                      <div className="lg:col-span-5 bg-white rounded-[28px] p-6 border border-black/[0.05] space-y-4 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Package className="w-5 h-5 text-[#F4C430]" />
                            <h3 className="text-base font-black text-[#1E1E1E]">
                              محصولات محبوب و پرفروش
                            </h3>
                          </div>
                        </div>

                        <div className="h-[270px] w-full pt-2" dir="ltr">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={POPULAR_PRODUCTS_CHART} layout="vertical">
                              <CartesianGrid strokeDasharray="3 3" stroke="#ECEEED" />
                              <XAxis type="number" stroke="#5F6368" fontSize={11} />
                              <YAxis dataKey="name" type="category" stroke="#5F6368" fontSize={10} width={90} />
                              <Tooltip
                                formatter={(val: any) => [`${val} عدد`, 'تعداد فروش']}
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                              />
                              <Bar dataKey="تعداد" fill="#163024" radius={[0, 8, 8, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Products & Discounts Management Tab */}
                {activeTab === 'products' && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-black text-[#1E1E1E]">مدیریت محصولات و تخفیف‌ها</h3>
                        <p className="text-xs text-[#5F6368]">
                          تنظیم قیمت‌ها، تخفیف‌های شگفت‌انگیز و رنگ‌بندی محصولات.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={openAddModal}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#E85D4A] hover:bg-[#d94d3a] text-white text-xs font-bold transition-colors shadow-sm cursor-pointer self-start sm:self-auto"
                      >
                        <Plus className="w-4 h-4" />
                        <span>افزودن محصول جدید</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {products.map((prod) => (
                        <div
                          key={prod.id}
                          className="bg-white rounded-[24px] p-4 border border-black/[0.05] flex gap-3.5 items-center shadow-2xs relative"
                        >
                          {prod.isOnSale && (
                            <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#E85D4A] text-white text-[10px] font-bold">
                              تخفیف‌دار
                            </span>
                          )}
                          <img
                            src={prod.image}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-20 rounded-xl object-cover object-top bg-[#ECEEED] shrink-0"
                          />
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center justify-between">
                              <span
                                className="font-latin text-[10px] font-bold px-2 py-0.5 rounded bg-[#ECEEED] text-[#5F6368]"
                                dir="ltr"
                              >
                                {prod.code}
                              </span>
                              <span className="text-[11px] text-[#5F6368]">
                                {prod.genderLabel}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-[#1E1E1E] truncate">
                              {prod.name}
                            </h4>
                            <div className="flex items-baseline gap-2 tabular-nums">
                              <span className="text-xs font-black text-[#E85D4A]">
                                {formatToman(prod.price)}
                              </span>
                              {prod.oldPrice && (
                                <span className="text-[10px] text-[#8C9095] line-through">
                                  {formatToman(prod.oldPrice)}
                                </span>
                              )}
                            </div>
                            <div className="pt-2 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditModal(prod)}
                                className="px-3 py-1.5 rounded-lg bg-[#ECEEED] hover:bg-[#1E1E1E] hover:text-white text-[#1E1E1E] text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" />
                                <span>ویرایش و تخفیف</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(prod.id)}
                                className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>حذف</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Content Management Tab */}
                {activeTab === 'content' && (
                  <div className="space-y-6 max-w-2xl">
                    <div>
                      <h3 className="text-lg font-black text-[#1E1E1E]">مدیریت شعارهای نوار متحرک</h3>
                      <p className="text-xs text-[#5F6368]">
                        شعارهای متحرک بالای صفحه را ویرایش یا اضافه کنید.
                      </p>
                    </div>

                    <div className="bg-white rounded-[24px] p-6 border border-black/[0.05] space-y-4">
                      <div className="space-y-2.5">
                        {marqueeItems.map((slogan, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#ECEEED] text-xs font-semibold text-[#1E1E1E]"
                          >
                            <span dir="ltr" className="font-latin">
                              {slogan}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setMarqueeItems(marqueeItems.filter((_, i) => i !== idx))
                              }
                              className="text-rose-600 hover:text-rose-800 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <input
                          type="text"
                          value={newSlogan}
                          onChange={(e) => setNewSlogan(e.target.value)}
                          placeholder="شعار جدید (مثلا: Super comfortable...)"
                          className="flex-1 px-4 py-2.5 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                          dir="ltr"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (newSlogan.trim()) {
                              setMarqueeItems([...marqueeItems, newSlogan.trim()]);
                              setNewSlogan('');
                            }
                          }}
                          className="px-5 py-2.5 rounded-xl bg-[#163024] text-white text-xs font-bold hover:bg-[#E85D4A] transition-colors cursor-pointer"
                        >
                          افزودن شعار
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Blog & SEO Management Tab */}
                {activeTab === 'blog' && (
                  <div className="space-y-6 max-w-3xl">
                    <div>
                      <h3 className="text-lg font-black text-[#1E1E1E]">مدیریت مقالات وبلاگ و سئو</h3>
                      <p className="text-xs text-[#5F6368]">
                        مقالات آموزشی و راهنمای والدین را مدیریت کنید.
                      </p>
                    </div>

                    <div className="bg-white rounded-[28px] p-6 border border-black/[0.05] space-y-4">
                      <div className="space-y-3">
                        {blogList.map((post) => (
                          <div
                            key={post.id}
                            className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#ECEEED]/7ordan border border-black/[0.04]"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={post.image}
                                alt={post.title}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-xl object-cover shrink-0"
                              />
                              <div className="min-w-0">
                                <h4 className="text-xs font-bold text-[#1E1E1E] truncate">
                                  {post.title}
                                </h4>
                                <p className="text-[11px] text-[#5F6368] truncate mt-0.5">
                                  {post.date} · {post.readTime}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setBlogList(blogList.filter((b) => b.id !== post.id))
                              }
                              className="text-rose-600 hover:text-rose-800 text-xs font-semibold cursor-pointer shrink-0"
                            >
                              حذف
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] space-y-3">
                        <h4 className="text-xs font-bold text-[#1E1E1E]">افزودن مقاله جدید</h4>
                        <input
                          type="text"
                          value={newBlogTitle}
                          onChange={(e) => setNewBlogTitle(e.target.value)}
                          placeholder="عنوان مقاله آموزشی..."
                          className="w-full px-4 py-2.5 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                        />
                        <textarea
                          rows={2}
                          value={newBlogExcerpt}
                          onChange={(e) => setNewBlogExcerpt(e.target.value)}
                          placeholder="خلاصه و چکیده مقاله..."
                          className="w-full px-4 py-2.5 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (newBlogTitle.trim()) {
                              const newPost: BlogPost = {
                                id: `blog-${Date.now()}`,
                                title: newBlogTitle,
                                excerpt: newBlogExcerpt || 'راهنمای کاربردی برای والدین.',
                                content: 'متن کامل مقاله آموزشی و کاربردی جهت بهبود تجربه خرید و نگهداری لباس کودک.',
                                image: IMAGES.yellowEditorial,
                                date: 'امروز',
                                readTime: '۴ دقیقه مطالعه',
                                category: 'آموزش',
                              };
                              setBlogList([newPost, ...blogList]);
                              setNewBlogTitle('');
                              setNewBlogExcerpt('');
                            }
                          }}
                          className="px-6 py-2.5 rounded-xl bg-[#163024] text-white text-xs font-bold hover:bg-[#E85D4A] transition-colors cursor-pointer"
                        >
                          انتشار مقاله در وبلاگ
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Orders Management Tab */}
                {activeTab === 'orders' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-black text-[#1E1E1E]">مدیریت سفارش‌ها و مشتریان</h3>
                      <p className="text-xs text-[#5F6368]">
                        تغییر وضعیت ارسال سفارش‌ها یا بررسی جزئیات خرید.
                      </p>
                    </div>

                    <div className="bg-white rounded-[28px] p-6 border border-black/[0.05]">
                      <div className="overflow-x-auto">
                        <table className="w-full text-right text-xs">
                          <thead>
                            <tr className="border-b border-black/[0.06] text-[#5F6368]">
                              <th className="pb-3 font-bold">کد پیگیری</th>
                              <th className="pb-3 font-bold">موبایل</th>
                              <th className="pb-3 font-bold">اقلام سفارش</th>
                              <th className="pb-3 font-bold">مبلغ</th>
                              <th className="pb-3 font-bold">تاریخ</th>
                              <th className="pb-3 font-bold">تغییر وضعیت</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/[0.04]">
                            {orders.map((ord) => (
                              <tr key={ord.id} className="hover:bg-[#ECEEED]/40">
                                <td className="py-4 font-bold tabular-nums" dir="ltr">
                                  {ord.trackingCode}
                                </td>
                                <td className="py-4 tabular-nums" dir="ltr">
                                  {ord.customerPhone}
                                </td>
                                <td className="py-4 text-[#5F6368]">{ord.itemsSummary}</td>
                                <td className="py-4 font-extrabold text-[#1E1E1E] tabular-nums">
                                  {formatToman(ord.totalPrice)}
                                </td>
                                <td className="py-4 text-[#5F6368]">{ord.date}</td>
                                <td className="py-4">
                                  <select
                                    value={ord.status}
                                    onChange={(e) => {
                                      const updated = orders.map((o) =>
                                        o.id === ord.id
                                          ? { ...o, status: e.target.value as any }
                                          : o,
                                      );
                                      onUpdateOrders(updated);
                                    }}
                                    className="px-3 py-1.5 rounded-xl bg-[#ECEEED] text-xs font-semibold focus:outline-none cursor-pointer"
                                  >
                                    <option value="pending">در انتظار</option>
                                    <option value="processing">در حال بسته‌بندی</option>
                                    <option value="delivered">ارسال شده</option>
                                    <option value="cancelled">لغو شده</option>
                                  </select>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. Site Settings Tab */}
                {activeTab === 'settings' && (
                  <div className="space-y-6 max-w-2xl">
                    <div>
                      <h3 className="text-lg font-black text-[#1E1E1E]">تنظیمات کلی سایت</h3>
                      <p className="text-xs text-[#5F6368]">
                        اطلاعات تماس، عنوان سایت و پارامترهای فروشگاه.
                      </p>
                    </div>

                    <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-black/[0.05] space-y-5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#1E1E1E]">
                          عنوان اصلی سایت
                        </label>
                        <input
                          type="text"
                          value={siteTitle}
                          onChange={(e) => setSiteTitle(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-[#1E1E1E]">
                            شماره تماس پشتیبانی
                          </label>
                          <input
                            type="text"
                            value={supportPhone}
                            onChange={(e) => setSupportPhone(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-[#ECEEED] text-xs tabular-nums text-left"
                            dir="ltr"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-[#1E1E1E]">
                            ایمیل پشتیبانی
                          </label>
                          <input
                            type="email"
                            value={supportEmail}
                            onChange={(e) => setSupportEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-[#ECEEED] text-xs text-left font-latin"
                            dir="ltr"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#1E1E1E]">
                          آستانه ارسال رایگان (تومان)
                        </label>
                        <input
                          type="text"
                          value={freeShippingThreshold}
                          onChange={(e) => setFreeShippingThreshold(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#ECEEED] text-xs tabular-nums text-left"
                          dir="ltr"
                        />
                      </div>

                      <div className="pt-3">
                        <button
                          type="button"
                          onClick={() => alert('تنظیمات با موفقیت ذخیره شد.')}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#163024] hover:bg-[#E85D4A] text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>ذخیره تغییرات تنظیمات</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Add / Edit Product & Discount Modal Sub-layer */}
          {(isAddingProduct || editingProduct) && (
            <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-6">
              <div
                className="fixed inset-0 bg-black/50"
                onClick={() => {
                  setIsAddingProduct(false);
                  setEditingProduct(null);
                }}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-black/10 space-y-5"
                dir="rtl"
              >
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                  <h3 className="text-base font-black text-[#1E1E1E]">
                    {isAddingProduct ? 'افزودن محصول جدید' : 'ویرایش محصول و تخفیف'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingProduct(false);
                      setEditingProduct(null);
                    }}
                    className="w-8 h-8 rounded-lg hover:bg-[#ECEEED] flex items-center justify-center text-[#1E1E1E] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label htmlFor={nameInputId} className="font-bold text-[#1E1E1E]">نام محصول</label>
                    <input
                      id={nameInputId}
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor={codeInputId} className="font-bold text-[#1E1E1E]">کد محصول</label>
                      <input
                        id={codeInputId}
                        type="text"
                        required
                        value={formCode}
                        onChange={(e) => setFormCode(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs text-left"
                        dir="ltr"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor={priceInputId} className="font-bold text-[#1E1E1E]">قیمت اصلی (تومان)</label>
                      <input
                        id={priceInputId}
                        type="number"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs text-left tabular-nums"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  {/* Discount Section */}
                  <div className="p-4 rounded-2xl bg-[#ECEEED]/70 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#1E1E1E] inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-[#E85D4A]" />
                        <span>تنظیم تخفیف ویژه</span>
                      </span>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formIsOnSale}
                          onChange={(e) => setFormIsOnSale(e.target.checked)}
                          className="w-4 h-4 accent-[#E85D4A]"
                        />
                        <span>برچسب تخفیف‌دار</span>
                      </label>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor={oldPriceInputId} className="text-[#5F6368]">قیمت قبلی / خط‌خورده (تومان)</label>
                      <input
                        id={oldPriceInputId}
                        type="number"
                        value={formOldPrice}
                        onChange={(e) => setFormOldPrice(e.target.value)}
                        placeholder="مثلا 2050000 (اختیاری)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white text-xs text-left tabular-nums"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor={genderInputId} className="font-bold text-[#1E1E1E]">دسته‌بندی جنسیتی</label>
                      <select
                        id={genderInputId}
                        value={formGender}
                        onChange={(e) => {
                          const val = e.target.value as any;
                          setFormGender(val);
                          setFormGenderLabel(
                            val === 'boys' ? 'پسرانه' : val === 'girls' ? 'دخترانه' : 'یونیسکس',
                          );
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                      >
                        <option value="boys">پسرانه</option>
                        <option value="girls">دخترانه</option>
                        <option value="unisex">یونیسکس</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label htmlFor={sizesInputId} className="font-bold text-[#1E1E1E]">سایزها (با کاما)</label>
                      <input
                        id={sizesInputId}
                        type="text"
                        value={formSizes}
                        onChange={(e) => setFormSizes(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs text-left"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={imageInputId} className="font-bold text-[#1E1E1E]">مسیر تصویر محصول</label>
                    <input
                      id={imageInputId}
                      type="text"
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs text-left"
                      dir="ltr"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={fabricInputId} className="font-bold text-[#1E1E1E]">جنس پارچه</label>
                    <input
                      id={fabricInputId}
                      type="text"
                      value={formFabric}
                      onChange={(e) => setFormFabric(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#ECEEED] text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={descInputId} className="font-bold text-[#1E1E1E]">توضیحات کوتاه</label>
                    <textarea
                      id={descInputId}
                      rows={2}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#ECEEED] text-xs focus:outline-none"
                    />
                  </div>

                  <div className="pt-3 flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-xl bg-[#E85D4A] hover:bg-[#d84d3a] text-white font-bold transition-colors cursor-pointer"
                    >
                      ذخیره محصول
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingProduct(false);
                        setEditingProduct(null);
                      }}
                      className="px-5 py-3 rounded-xl bg-[#ECEEED] hover:bg-black/10 font-bold transition-colors cursor-pointer"
                    >
                      انصراف
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
