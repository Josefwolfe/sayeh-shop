import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
  onOpenCart: () => void;
}

export function Toast({ toast, onDismiss, onOpenCart }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-4 left-4 sm:right-6 sm:left-auto z-50 pointer-events-none flex justify-center sm:justify-start"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto w-full max-w-sm rounded-2xl bg-[#163024] text-white px-4 py-3.5 shadow-[0_18px_42px_rgba(22,48,36,0.34)] border border-white/10 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#F4C430]/20 text-[#F4C430] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold truncate">
                  {toast.title}
                </p>
                {toast.subtitle && (
                  <p className="text-[11px] text-white/75 truncate mt-0.5">
                    {toast.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onDismiss();
                  onOpenCart();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E85D4A] hover:bg-[#d84d3a] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>سبد خرید</span>
              </button>

              <button
                type="button"
                onClick={onDismiss}
                aria-label="بستن اعلان"
                className="w-7 h-7 rounded-lg hover:bg-white/10 text-white/75 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
