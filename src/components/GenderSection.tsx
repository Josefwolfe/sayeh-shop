import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { GENDER_MEDIA, type ProductFilter } from '../data/products';

interface GenderSectionProps {
  onSelectGender: (filter: ProductFilter) => void;
}

export function GenderSection({ onSelectGender }: GenderSectionProps) {
  return (
    <section className="bg-[#ECEEED] py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* BOYS EDITORIAL SPLIT */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelectGender('boys')}
            className="group relative flex items-center justify-between gap-3 sm:gap-6 px-2 sm:px-4 py-4 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D4A] rounded-3xl"
          >
            <div className="relative z-10 flex flex-col items-start gap-3 max-w-[205px] sm:max-w-[235px] shrink-0">
              <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D8287]">
                Boys&apos; collection, 2026
              </span>
              <span className="text-[2.65rem] sm:text-[3.6rem] lg:text-[4.3rem] font-black leading-none text-[#7BA7C7] group-hover:text-[#588BB0] transition-colors tracking-tight">
                پســرانه
              </span>
              <p className="font-latin text-xs text-[#6B7075] leading-relaxed text-right">
                Soft organic cuts built for nonstop climbing, running &amp; bold play.
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
                <span>دیدن مجموعه پسرانه</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </span>
            </div>

            <div className="relative flex-1 max-w-[280px] sm:max-w-[340px] aspect-[3/4] flex items-center justify-center">
              <img
                src={GENDER_MEDIA.boy}
                alt="کالکشن لباس پسرانه"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain studio-blend-mask brightness-[1.015] transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </motion.button>

          {/* GIRLS EDITORIAL SPLIT */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelectGender('girls')}
            className="group relative flex flex-row-reverse items-center justify-between gap-3 sm:gap-6 px-2 sm:px-4 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D4A] rounded-3xl"
          >
            <div className="relative z-10 flex flex-col items-end gap-3 max-w-[205px] sm:max-w-[235px] shrink-0">
              <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D8287]">
                Girls&apos; collection, 2026
              </span>
              <span className="text-[2.65rem] sm:text-[3.6rem] lg:text-[4.3rem] font-black leading-none text-[#E4958A] group-hover:text-[#E85D4A] transition-colors tracking-tight">
                دختــرانه
              </span>
              <p className="font-latin text-xs text-[#6B7075] leading-relaxed text-left">
                Joyful palettes &amp; cloud-soft cottons designed for bright everyday stories.
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
                <span>دیدن مجموعه دخترانه</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </span>
            </div>

            <div className="relative flex-1 max-w-[270px] sm:max-w-[330px] aspect-[3/4] flex items-center justify-center">
              <div className="w-full h-full rounded-[38px] overflow-hidden">
                <img
                  src={GENDER_MEDIA.girl}
                  alt="کالکشن لباس دخترانه"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top studio-blend-mask transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
