import { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, Check } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/products';

interface CommunitySectionProps {
  onPostClick?: () => void;
}

export function CommunitySection({ onPostClick }: CommunitySectionProps) {
  const [followed, setFollowed] = useState(false);

  return (
    <section id="community" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="rounded-[36px] bg-white border border-black/[0.04] p-7 sm:p-10 lg:p-12 shadow-[0_14px_40px_rgba(30,30,30,0.04)]">
        {/* Top Row: Editorial Copy + Follow CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-[#E85D4A]">
                دوز روزانه‌ی شادی
              </span>
              <span className="font-latin text-[11px] font-semibold tracking-wide text-[#5F6368]/75">
                Daily dose of joy
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E1E] tracking-tight">
              اسکرولِ شاد بعدی‌تان.
            </h2>
            <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed">
              ایده‌های تازه‌ی لباس، ست‌های بامزه و لحظه‌های کوچک شادی.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFollowed((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-bold transition-all self-start lg:self-auto cursor-pointer ${
              followed
                ? 'bg-[#163024] text-white'
                : 'bg-[#ECEEED] hover:bg-[#E85D4A] text-[#1E1E1E] hover:text-white'
            }`}
          >
            {followed ? (
              <>
                <Check className="w-4 h-4 text-[#F4C430]" />
                <span>در اینستاگرام دنبال شد</span>
              </>
            ) : (
              <>
                <Instagram className="w-4 h-4" />
                <span>دنبال کردن در اینستاگرام</span>
              </>
            )}
          </button>
        </div>

        {/* Lifestyle Mini-Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {INSTAGRAM_POSTS.map((post, index) => (
            <motion.button
              key={post.id}
              type="button"
              onClick={onPostClick}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/5] rounded-[24px] overflow-hidden bg-[#ECEEED] text-right cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                <div className="flex items-center justify-between text-[11px] font-latin">
                  <span className="opacity-90" dir="ltr">
                    {post.handle}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded-full">
                    <Heart className="w-3 h-3 fill-[#F4C430] text-[#F4C430]" />
                    <span className="font-sans tabular-nums">{post.likes}</span>
                  </span>
                </div>
                <p className="text-xs font-medium leading-relaxed line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
