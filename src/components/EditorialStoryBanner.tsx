import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { GENDER_MEDIA } from '../data/products';

interface EditorialStoryBannerProps {
  onExploreClick: () => void;
}

export function EditorialStoryBanner({ onExploreClick }: EditorialStoryBannerProps) {
  return (
    <section id="story" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10 sm:space-y-14">
      {/* Main Brand Story Editorial Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[36px] bg-white border border-black/[0.04] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_48px_rgba(30,30,30,0.05)]"
      >
        {/* Editorial Copy */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="text-xs sm:text-sm font-bold text-[#E85D4A]">
              به دنیای کوچک ما خوش آمدید
            </span>
            <span className="font-latin text-[11px] font-semibold text-[#5F6368]/75">
              Our story
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#1E1E1E] leading-[1.3] tracking-tight">
            بگذارید <span className="text-[#E85D4A]">کوچک</span> بمانند.
            <br />و کمی هم <span className="text-[#E85D4A]">شیطون</span>.
          </h2>

          <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed max-w-md">
            ما لباس‌هایی می‌دوزیم که مزاحم بازی، پریدن و کنجکاوی بچه‌ها نمی‌شوند؛
            با پارچه‌های پنبه‌ای لطیف، برش‌های آزاد و رنگ‌هایی که لبخند می‌آورند.
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#E85D4A] hover:bg-[#d84d3a] text-white text-sm font-bold shadow-[0_12px_28px_rgba(232,93,74,0.28)] transition-all hover:-translate-y-0.5 cursor-pointer group"
            >
              <span>ماجراجویی بعدی‌شان را پیدا کنید</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </button>
          </div>
        </div>

        {/* Cheerful Yellow Editorial Photography */}
        <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] bg-[#F4C430]/35 overflow-hidden">
          <img
            src={GENDER_MEDIA.editorialYellow}
            alt="بگذارید کوچک بمانند و کمی هم شیطون"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </motion.div>

      {/* Short Closing CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[32px] bg-[#E6DBD5] px-6 sm:px-12 py-10 sm:py-14 text-center flex flex-col items-center justify-center gap-4 border border-black/[0.04]"
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#E85D4A]">
          <span>رویاهای بزرگ از کوچک شروع می‌شوند</span>
          <span className="font-latin text-[11px] font-medium text-[#5F6368]">
            Big dreams start small
          </span>
        </div>

        <h3 className="text-2xl sm:text-4xl font-black text-[#1E1E1E] tracking-tight">
          یک لباس کوچک. یک عالمه شادی.
        </h3>

        <button
          type="button"
          onClick={onExploreClick}
          className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E1E1E] hover:bg-[#E85D4A] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer group"
        >
          <span>مشاهده همه لباس‌ها</span>
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </button>
      </motion.div>
    </section>
  );
}
