import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';
import type { ProductFilter } from '../data/products';

interface NavbarProps {
  cartCount: number;
  activeNav: string;
  onSelectNav: (id: string, filter?: ProductFilter) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS: Array<{
  id: string;
  label: string;
  href: string;
  filter?: ProductFilter;
  hasQuickFilters?: boolean;
}> = [
  { id: 'home', label: 'خانه', href: '#hero' },
  {
    id: 'all',
    label: 'همه محصولات',
    href: '#products',
    filter: 'all',
    hasQuickFilters: true,
  },
  { id: 'boys', label: 'پسرانه', href: '#products', filter: 'boys' },
  { id: 'girls', label: 'دخترانه', href: '#products', filter: 'girls' },
  { id: 'journal', label: 'مجله', href: '#community' },
  { id: 'about', label: 'درباره ما', href: '#story' },
  { id: 'contact', label: 'تماس با ما', href: '#footer' },
];

const QUICK_FILTERS: Array<{ id: ProductFilter; label: string; hint: string }> = [
  { id: 'featured', label: 'محصولات ویژه', hint: 'پرفروش و منتخب فصل' },
  { id: 'new', label: 'تازه‌ها', hint: 'جدیدترین رسیدهای ۲۰۲۶' },
  { id: 'sale', label: 'تخفیف‌دارها', hint: 'پیشنهادهای شگفت‌انگیز' },
  { id: 'cheapest', label: 'ارزان‌ترین‌ها', hint: 'مرتب‌سازی از کمترین قیمت' },
];

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center select-none" aria-label="صفحه اصلی">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="12"
          fill={light ? '#F4C430' : '#E85D4A'}
        />
        <circle cx="13" cy="14" r="2.2" fill={light ? '#163024' : '#FFFFFF'} />
        <circle cx="23" cy="14" r="2.2" fill={light ? '#163024' : '#FFFFFF'} />
        <path
          d="M11.5 21C13.3 24.4 22.7 24.4 24.5 21"
          stroke={light ? '#163024' : '#FFFFFF'}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Navbar({
  cartCount,
  activeNav,
  onSelectNav,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateTo = (id: string, href: string, filter?: ProductFilter) => {
    onSelectNav(id, filter);
    setMobileMenuOpen(false);
    setProductsMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#ECEEED]/86 backdrop-blur-md border-b border-black/[0.06] shadow-[0_8px_28px_rgba(30,30,30,0.04)]'
            : 'bg-[#ECEEED]/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[76px] flex items-center justify-between gap-6">
          {/* Right: Mobile Hamburger + Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="باز کردن منو"
              className="lg:hidden w-10 h-10 rounded-xl hover:bg-black/[0.05] flex items-center justify-center text-[#1E1E1E] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home', '#hero');
              }}
              className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D4A] rounded-xl"
            >
              <BrandLogo />
            </a>
          </div>

          {/* Center: Desktop Navigation Links + Quick Filter Dropdown */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#5F6368]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              if (link.hasQuickFilters) {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setProductsMenuOpen(true)}
                    onMouseLeave={() => setProductsMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => navigateTo(link.id, link.href, link.filter)}
                      className={`relative py-1.5 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'text-[#E85D4A] font-semibold'
                          : 'hover:text-[#1E1E1E]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          productsMenuOpen ? 'rotate-180 text-[#E85D4A]' : ''
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#E85D4A]"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {productsMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-full right-0 pt-2.5 w-64 z-50"
                        >
                          <div className="rounded-2xl bg-white/98 backdrop-blur-md border border-black/[0.07] shadow-[0_18px_40px_rgba(30,30,30,0.12)] p-2 space-y-0.5">
                            <div className="px-3 py-1.5 text-[11px] font-medium text-[#8C9095]">
                              فیلتر سریع محصولات
                            </div>
                            {QUICK_FILTERS.map((qf) => (
                              <button
                                key={qf.id}
                                type="button"
                                onClick={() => navigateTo('all', '#products', qf.id)}
                                className="w-full text-right px-3 py-2.5 rounded-xl hover:bg-[#ECEEED] transition-colors cursor-pointer group"
                              >
                                <div className="text-xs font-bold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
                                  {qf.label}
                                </div>
                                <div className="text-[11px] text-[#5F6368] mt-0.5">
                                  {qf.hint}
                                </div>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(link.id, link.href, link.filter);
                  }}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#E85D4A] font-semibold'
                      : 'hover:text-[#1E1E1E]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#E85D4A]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Left: Search, Cart Badge & Login Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="جستجو"
              className="w-10 h-10 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#1E1E1E] transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <motion.button
              key={cartCount}
              initial={cartCount > 0 ? { scale: 1.18 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              type="button"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              className="relative w-10 h-10 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#1E1E1E] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#E85D4A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                  {cartCount.toLocaleString('fa-IR')}
                </span>
              )}
            </motion.button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="ورود به حساب کاربری"
              className="hidden sm:flex w-10 h-10 rounded-full hover:bg-black/[0.06] items-center justify-center text-[#1E1E1E] transition-colors cursor-pointer"
            >
              <User className="w-[19px] h-[19px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer with Quick Filter Shortcuts */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-start">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/35 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="relative z-10 w-[305px] max-w-[86vw] bg-[#ECEEED] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.08]">
                  <BrandLogo />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="بستن منو"
                    className="w-9 h-9 rounded-xl hover:bg-black/[0.06] flex items-center justify-center text-[#1E1E1E] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeNav === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(link.id, link.href, link.filter);
                        }}
                        className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#E85D4A] text-white font-semibold'
                            : 'text-[#1E1E1E] hover:bg-white/75'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>

                {/* Quick Filter Shortcuts in Mobile Drawer */}
                <div className="pt-4 border-t border-black/[0.08]">
                  <p className="text-xs font-bold text-[#5F6368] mb-3 px-1">
                    فیلتر سریع
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {QUICK_FILTERS.map((qf) => (
                      <button
                        key={qf.id}
                        type="button"
                        onClick={() => navigateTo('all', '#products', qf.id)}
                        className="px-3 py-2.5 rounded-xl bg-white hover:bg-[#1E1E1E] text-[#1E1E1E] hover:text-white text-xs font-semibold text-center transition-colors cursor-pointer shadow-2xs"
                      >
                        {qf.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="mt-6 w-full py-3 px-4 rounded-2xl bg-white text-[#1E1E1E] text-sm font-semibold flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <User className="w-4 h-4 text-[#E85D4A]" />
                <span>ورود به حساب کاربری</span>
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
