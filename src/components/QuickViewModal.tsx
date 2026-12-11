import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Check } from 'lucide-react';
import { formatToman } from '../data/outfits';

export interface QuickViewProduct {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  colorName: string;
  colorHex: string;
  fabric: string;
  description: string;
  sizes: string[];
}

interface QuickViewModalProps {
  product: QuickViewProduct | null;
  onClose: () => void;
  onAddToCart: (product: QuickViewProduct, size: string) => void;
}

export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] ?? product.sizes[0] ?? '۵–۶ سال');
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [product]);

  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, selectedSize);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 420);
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[88dvh] sm:max-h-[86dvh] rounded-[26px] sm:rounded-[30px] bg-white overflow-hidden shadow-2xl border border-black/[0.06] flex flex-col sm:grid sm:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پیش‌نمایش"
              className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-[#ECEEED] text-[#1E1E1E] flex items-center justify-center shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Product Image — Compact on mobile, full column on desktop */}
            <div className="sm:col-span-5 bg-[#ECEEED] flex items-center justify-center px-4 py-3 sm:p-5 h-[195px] sm:h-auto sm:min-h-[380px] shrink-0">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full max-h-[175px] sm:max-h-[340px] w-auto object-contain studio-blend-mask"
              />
            </div>

            {/* Details + Sticky Footer CTA on mobile */}
            <div className="sm:col-span-7 flex flex-col min-h-0 flex-1">
              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7 pb-3 sm:pb-5 space-y-3 sm:space-y-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-[#5F6368] mb-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: product.colorHex }}
                    />
                    <span>رنگ: {product.colorName}</span>
                  </div>
                  <h3 className="text-base sm:text-xl font-black text-[#1E1E1E] leading-snug">
                    {product.name}
                  </h3>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-base sm:text-lg font-extrabold text-[#E85D4A]">
                      {formatToman(product.price)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-xs text-[#8C9095] line-through">
                        {formatToman(product.oldPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed">
                  {product.description}
                </p>

                <div className="text-[11px] sm:text-xs text-[#5F6368] bg-[#ECEEED]/75 rounded-xl px-3 py-2">
                  جنس پارچه:{' '}
                  <span className="font-semibold text-[#1E1E1E]">
                    {product.fabric}
                  </span>
                </div>

                {/* Size Picker */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#1E1E1E]">
                    انتخاب سایز (بر اساس سن):
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 sm:gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`py-2 px-1.5 rounded-xl text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#1E1E1E] border-[#1E1E1E] text-white'
                              : 'bg-white border-black/12 text-[#1E1E1E] hover:border-[#E85D4A]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Always-Visible Action Bar */}
              <div className="p-3.5 sm:p-6 sm:pt-3 border-t border-black/[0.06] bg-white shrink-0">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`w-full py-3 sm:py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    added
                      ? 'bg-[#163024] text-white'
                      : 'bg-[#E85D4A] hover:bg-[#d94d3a] text-white shadow-[0_10px_24px_rgba(232,93,74,0.28)]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>اضافه شد!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>افزودن به سبد خرید</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
