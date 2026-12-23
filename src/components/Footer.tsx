import { useState, FormEvent } from 'react';
import { ArrowUp, ShieldCheck, Truck, RotateCcw, Check, Sparkles, Settings } from 'lucide-react';
import { ProductFilter } from '../data/products';

interface FooterProps {
  onSelectFilter: (filter: ProductFilter) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
}

export function Footer({
  onSelectFilter,
  onOpenCart,
  onOpenSearch,
  onOpenAdmin,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="footer" className="bg-[#163024] text-white mt-8 rounded-t-[40px] sm:rounded-t-[52px] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
        {/* Mustard-Yellow Newsletter Strip */}
        <div className="rounded-[28px] bg-[#F4C430] text-[#1E1E1E] p-6 sm:p-9 mb-12 sm:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#163024]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>باشگاه کوچولوها</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              از کالکشن‌های تازه و تخفیف‌های شاد زودتر باخبر شوید
            </h3>
            <p className="text-xs sm:text-sm text-[#1E1E1E]/80">
              قول می‌دهیم فقط خبرهای خوب و ایده‌های ست‌کردن برایتان بفرستیم.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-2.5 px-5 py-4 rounded-2xl bg-[#163024] text-white text-sm font-bold">
                <Check className="w-4 h-4 text-[#F4C430]" />
                <span>عضویت شما در خبرنامه با موفقیت ثبت شد!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ایمیل یا شماره تماس خود را وارد کنید..."
                  className="flex-1 px-4 py-3.5 rounded-2xl bg-white text-[#1E1E1E] placeholder:text-[#5F6368] text-sm focus:outline-none focus:ring-2 focus:ring-[#163024]"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-[#163024] hover:bg-[#E85D4A] text-white text-sm font-bold transition-colors shrink-0 cursor-pointer"
                >
                  عضویت در خبرنامه
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Friendly Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-white/12">
          {/* Column 1: کمد شادی */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#F4C430]">کمد شادی</h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('boys')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  کالکشن پسرانه
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('girls')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  کالکشن دخترانه
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('party')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  لباس مهمانی و تولد
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('autumn')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  کالکشن پاییز زیبا
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('sale')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  تخفیف‌دارهای ویژه
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: کمی راهنمایی */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#F4C430]">کمی راهنمایی</h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('hero')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  اتاق پرو تعاملی
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  جستجو با کد محصول
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  مشاهده سبد خرید من
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('cheapest')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  پیشنهادهای اقتصادی
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-[#F4C430] hover:underline font-bold inline-flex items-center gap-1.5 pt-1 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>ورود به پنل مدیریت سایت</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: دنیای کوچک ما */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#F4C430]">دنیای کوچک ما</h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('story')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  داستان ما
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('community')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  اینستاگرام و استایل‌ها
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('occasions')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  ایده‌های ست‌کردن فصلی
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectFilter('new')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  تازه‌ترین‌های هفته
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: سلام کنیم */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#F4C430]">سلام کنیم</h4>
            <div className="space-y-2.5 text-sm text-white/80 leading-relaxed">
              <p>تهران، خیابان فرشته، استودیو طراحی لباس کودک</p>
              <p className="tabular-nums" dir="ltr">
                021 - 2204 8810
              </p>
              <p className="font-latin text-xs text-white/70" dir="ltr">
                hello@kidsstudio.ir
              </p>
              <p className="text-xs text-white/60 pt-1">
                پاسخ‌گویی همه‌روزه از ۹ صبح تا ۹ شب
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Trust Bar: خیالتان راحت + Scroll to Top */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <span className="text-xs font-black text-[#F4C430] shrink-0">
              خیالتان راحت:
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F4C430]" />
                <span>پرداخت امن شتاب</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#F4C430]" />
                <span>ارسال سریع</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#F4C430]" />
                <span>مرجوعی آسان</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end lg:self-auto">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F4C430] text-[#163024] text-xs font-bold hover:bg-white transition-colors cursor-pointer shadow-xs"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>پنل مدیریت</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#E85D4A] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <span>بازگشت به بالا</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Brand Signature & Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <span className="font-latin text-[11px] tracking-widest uppercase">
            KIDSWEAR STUDIO · 2026
          </span>
          <p>© ۱۴۰۵ فروشگاه اینترنتی لباس کودک — طراح: علی گیم</p>
        </div>
      </div>
    </footer>
  );
}
