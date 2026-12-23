import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, User, Check } from 'lucide-react';
import { ProductItem } from '../data/products';
import { formatToman } from '../data/outfits';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  productsList: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
}

const OCCASION_PERSIAN: Record<string, string> = {
  party: 'مهمانی تولد',
  autumn: 'پاییز پاییزه',
  street: 'خیابانی روزمره',
  play: 'بازی پارک',
};

export function SearchModal({
  open,
  onClose,
  productsList,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? productsList.filter((p) => {
        const occasionText = p.occasions
          .map((o) => OCCASION_PERSIAN[o] ?? o)
          .join(' ');
        const haystack =
          `${p.name} ${p.code} ${p.genderLabel} ${p.colorName} ${occasionText}`.toLowerCase();
        return haystack.includes(trimmed);
      })
    : productsList.slice(0, 6);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl rounded-[28px] bg-white shadow-2xl border border-black/[0.06] overflow-hidden"
          >
            <div className="p-4 sm:p-5 border-b border-black/[0.06] flex items-center gap-3">
              <Search className="w-5 h-5 text-[#E85D4A] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="می‌توانید نام دسته‌بندی، نام محصول یا کد محصول را جستجو کنید"
                className="flex-1 bg-transparent text-xs sm:text-sm text-[#1E1E1E] placeholder:text-[#8C9095] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-semibold text-[#5F6368] hover:text-[#1E1E1E] px-2 cursor-pointer"
                >
                  پاک کردن
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن جستجو"
                className="w-8 h-8 rounded-xl hover:bg-[#ECEEED] flex items-center justify-center text-[#1E1E1E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            {!trimmed && (
              <div className="px-4 pt-3 pb-1 flex flex-wrap items-center gap-1.5">
                {['پسرانه', 'دخترانه', 'مهمانی', 'پاییزه', 'KD-201', 'KD-102'].map(
                  (chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setQuery(chip)}
                      className="px-3 py-1 rounded-full bg-[#ECEEED] hover:bg-[#1E1E1E] text-[#5F6368] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ),
                )}
              </div>
            )}

            <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
              {results.length === 0 ? (
                <p className="text-center text-sm text-[#5F6368] py-8">
                  محصولی با عبارت «{query}» پیدا نشد.
                </p>
              ) : (
                results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-[#ECEEED] transition-colors text-right cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-16 rounded-xl object-cover object-top bg-[#ECEEED] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-bold text-[#1E1E1E] truncate">
                          {product.name}
                        </div>
                        <span
                          dir="ltr"
                          className="font-latin text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#ECEEED] text-[#5F6368] shrink-0"
                        >
                          {product.code}
                        </span>
                      </div>
                      <div className="text-xs text-[#5F6368] mt-0.5">
                        {product.genderLabel} · {product.colorName}
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#E85D4A] tabular-nums shrink-0">
                      {formatToman(product.price)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  const [phone, setPhone] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoggedIn(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md rounded-[28px] bg-white p-6 sm:p-7 shadow-2xl border border-black/[0.06]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="absolute top-4 left-4 w-8 h-8 rounded-xl hover:bg-[#ECEEED] flex items-center justify-center text-[#1E1E1E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {loggedIn ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#163024]/10 text-[#163024] flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-[#1E1E1E]">خوش آمدید!</h3>
                <p className="text-sm text-[#5F6368]">
                  کد تایید به شماره <span className="font-bold text-[#1E1E1E] tabular-nums" dir="ltr">{phone}</span> ارسال شد.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLoggedIn(false);
                    setPhone('');
                    onClose();
                  }}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[#163024] text-white text-xs font-bold hover:bg-[#E85D4A] transition-colors cursor-pointer"
                >
                  بازگشت به فروشگاه
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#E85D4A]/10 text-[#E85D4A] flex items-center justify-center mb-3">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black text-[#1E1E1E]">
                    ورود یا ثبت‌نام
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F6368]">
                    شماره موبایل خود را وارد کنید تا سفارش‌ها و سایزهای ذخیره‌شده کوچولویتان همیشه همراهتان باشد.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1E1E] mb-1.5">
                    شماره موبایل
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 6789"
                    className="w-full px-4 py-3 rounded-2xl bg-[#ECEEED] text-[#1E1E1E] text-sm text-left tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E85D4A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#E85D4A] hover:bg-[#d94d3a] text-white text-sm font-bold shadow-[0_10px_24px_rgba(232,93,74,0.26)] transition-colors cursor-pointer"
                >
                  دریافت کد ورود
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
