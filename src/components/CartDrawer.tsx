import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { formatToman } from '../data/outfits';

export interface CartItem {
  key: string;
  id: string;
  name: string;
  price: number;
  image: string;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClear();
    }, 250);
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#ECEEED] h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-white border-b border-black/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#E85D4A]" />
                <h2 className="text-base font-black text-[#1E1E1E]">سبد خرید</h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="بستن سبد خرید"
                className="w-9 h-9 rounded-xl hover:bg-[#ECEEED] flex items-center justify-center text-[#1E1E1E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#163024]/10 text-[#163024] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-[#1E1E1E]">
                    سفارش شما ثبت شد!
                  </h3>
                  <p className="text-sm text-[#5F6368] max-w-xs leading-relaxed">
                    بسته شاد شما با کد پیگیری <span className="font-bold text-[#1E1E1E] tabular-nums">#KD-2048</span> آماده ارسال می‌شود.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-3 px-6 py-2.5 rounded-xl bg-[#163024] text-white text-xs font-semibold hover:bg-[#E85D4A] transition-colors cursor-pointer"
                  >
                    ادامه خرید
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2.5">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#E85D4A] flex items-center justify-center shadow-xs">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-[#1E1E1E]">
                    سبد خرید شما هنوز خالی است
                  </p>
                  <p className="text-xs text-[#5F6368] max-w-[230px] leading-relaxed">
                    از بخش پرو مجازی لباس مورد نظرتان را امتحان کنید یا از محصولات زیر انتخاب کنید.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-black/[0.05] shadow-2xs"
                    >
                      <div className="w-20 h-24 rounded-xl bg-[#ECEEED] overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-[#1E1E1E] truncate">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label="حذف از سبد"
                              className="text-[#8C9095] hover:text-[#E85D4A] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-[#5F6368]">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-black/15"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            <span>{item.colorName}</span>
                            <span aria-hidden="true">·</span>
                            <span>سایز {item.size}</span>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-xl bg-[#ECEEED] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="افزایش تعداد"
                              className="p-0.5 text-[#1E1E1E] hover:text-[#E85D4A] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold tabular-nums min-w-[16px] text-center">
                              {item.quantity.toLocaleString('fa-IR')}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="کاهش تعداد"
                              className="p-0.5 text-[#1E1E1E] hover:text-[#E85D4A] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-xs font-extrabold text-[#1E1E1E] tabular-nums">
                            {formatToman(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && !checkedOut && (
              <div className="p-5 bg-white border-t border-black/[0.06] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5F6368]">مبلغ قابل پرداخت</span>
                  <span className="text-base font-black text-[#1E1E1E] tabular-nums">
                    {formatToman(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-2xl bg-[#E85D4A] hover:bg-[#d94d3a] text-white text-sm font-bold shadow-[0_10px_24px_rgba(232,93,74,0.26)] transition-colors cursor-pointer"
                >
                  تکمیل سفارش
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
