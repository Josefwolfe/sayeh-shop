import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { GENDER_MEDIA, ProductFilter } from '../data/products';
import { OUTFITS } from '../data/outfits';

interface OccasionsBentoProps {
  onSelectFilter: (filter: ProductFilter) => void;
}

export function OccasionsBento({ onSelectFilter }: OccasionsBentoProps) {
  return (
    <section id="occasions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-[#E85D4A]">
              دنیای خودشان، به روش خودشان
            </span>
            <span className="font-latin text-[11px] font-semibold tracking-wide text-[#5F6368]/75">
              Their world, their way
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E1E] tracking-tight">
            برنامه‌ی امروز چیه؟
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onSelectFilter('all')}
          className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-bold text-[#1E1E1E] hover:text-[#E85D4A] transition-colors cursor-pointer group"
        >
          <span>همه را ببینید</span>
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </button>
      </div>

      {/* Editorial Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
        {/* Card 1: Pastel Beige Party Card (5 cols) */}
        <motion.button
          type="button"
          onClick={() => onSelectFilter('party')}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group relative md:col-span-5 rounded-[32px] bg-[#E6DBD5] overflow-hidden text-right flex flex-col justify-between min-h-[430px] sm:min-h-[470px] border border-black/[0.04] cursor-pointer"
        >
          <div className="p-7 sm:p-8 z-10 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#E85D4A]">برای روزهای خاص</span>
              <span className="font-latin text-[11px] font-medium text-[#5F6368]">
                Party edit
              </span>
            </div>
            <h3 className="text-2xl sm:text-[30px] font-black text-[#1E1E1E] leading-snug">
              مناسبت خاصی دعوتـــی؟
            </h3>
            <p className="text-xs sm:text-sm text-[#5F6368] max-w-[260px] leading-relaxed">
              لباس‌های ظریف، نرم و آزاد برای تولدها، مهمانی‌ها و عکس‌های ماندگار.
            </p>
            <div className="pt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
              <span>خرید مهمانی</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </div>
          </div>

          <div className="relative h-64 sm:h-72 w-full overflow-hidden">
            <img
              src={GENDER_MEDIA.partyGirl}
              alt="مناسبت خاصی دعوتی - لباس مهمانی کودک"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </motion.button>

        {/* Card 2: Large Autumn Editorial Card (7 cols) */}
        <motion.button
          type="button"
          onClick={() => onSelectFilter('autumn')}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group relative md:col-span-7 rounded-[32px] overflow-hidden min-h-[430px] sm:min-h-[470px] text-right bg-[#D9D5CE] border border-black/[0.04] cursor-pointer"
        >
          <img
            src={GENDER_MEDIA.autumnBoy}
            alt="کالکشن پاییز زیبا"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#163024]/82 via-[#163024]/25 to-transparent" />

          <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-end text-white">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-xs font-bold text-[#F4C430]">فصل رنگ‌های گرم</span>
              <span className="font-latin text-[11px] font-medium text-white/75">
                Autumn &apos;26
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight">
              کالکشن پاییز زیبا
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
              پلیورهای بافت لطیف، مخمل کبریتی و چهارخونه‌های نرم برای گردش‌های خنک و پرانرژی.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-white text-[#1E1E1E] text-xs sm:text-sm font-bold group-hover:bg-[#E85D4A] group-hover:text-white transition-colors">
              <span>دیدن کالکشن پاییز</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </div>
          </div>
        </motion.button>

        {/* Card 3: Street & Play Card (7 cols) */}
        <motion.button
          type="button"
          onClick={() => onSelectFilter('street')}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="group relative md:col-span-7 rounded-[32px] bg-white overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[250px] text-right border border-black/[0.04] cursor-pointer"
        >
          <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#E85D4A]">
                  برای دویدن و بازی
                </span>
                <span className="font-latin text-[11px] text-[#5F6368]">
                  Play &amp; Street
                </span>
              </div>
              <h3 className="text-2xl font-black text-[#1E1E1E]">
                استایل راحت پارک و کوچه
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed">
                تی‌شرت‌های پنبه‌ای نفس‌کش و شلوارهای کشی بادوام برای ماجراجویی‌های هر روزه.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
              <span>خرید استایل روزمره</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </div>
          </div>

          <div className="sm:col-span-5 relative min-h-[200px] sm:min-h-full bg-[#ECEEED] overflow-hidden">
            <img
              src={GENDER_MEDIA.boy}
              alt="استایل روزمره و بازی کودک"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </motion.button>

        {/* Card 4: Cozy Essentials / Bestsellers Card (5 cols) */}
        <motion.button
          type="button"
          onClick={() => onSelectFilter('featured')}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="group relative md:col-span-5 rounded-[32px] bg-[#F4C430]/25 overflow-hidden grid grid-cols-12 items-stretch min-h-[250px] text-right border border-[#F4C430]/35 cursor-pointer"
        >
          <div className="col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <span className="font-latin text-[11px] font-bold uppercase tracking-wider text-[#163024]/75">
                Little favorites
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#1E1E1E] leading-snug">
                محبوب‌ترین ست‌های بچه‌ها
              </h3>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                انتخاب اول مامان‌ها و باباها برای استایل راحت و شیک.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
              <span>دیدن محصولات ویژه</span>
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            </div>
          </div>

          <div className="col-span-5 relative overflow-hidden bg-[#ECEEED]">
            <img
              src={OUTFITS[2].modelImage}
              alt="محبوب‌ترین ست‌های بچه‌ها"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </motion.button>
      </div>
    </section>
  );
}
