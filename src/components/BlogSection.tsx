import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Clock, Calendar, ArrowLeft, X, Share2, Check } from 'lucide-react';
import { IMAGES } from '../data/images';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'راهنمای انتخاب لباس پاییزی راحت و گرم برای کودکان',
    excerpt:
      'روزهای خنک پاییز نیازمند لباس‌هایی است که هم بدن کودک را گرم نگه دارد و هم آزادی حرکت کامل را برای بازی در پارک فراهم کند.',
    content:
      'پاییز یکی از زیباترین فصل‌ها برای بازی و دویدن کودکان در میان برگ‌های رنگارنگ است. اما تغییرات دمایی هوا باعث می‌شود انتخاب لباس مناسب اهمیت ویژه‌ای پیدا کند. استفاده از استایل لایه‌لایه (Layering) بهترین راهکار است. به عنوان مثال، یک پیراهن چهارخونه نخی روی تی‌شرت یا یک هودی کرم نرم، هم گرمای مطلوب را ایجاد می‌کند و هم به راحتی در هنگام فعالیت زیاد قابل تنظیم است. پارچه‌های ارگانیک پنبه‌ای و دورس‌های تنفس‌پذیر انتخاب اول برای جلوگیری از عرق کردن و سرماخوردگی کودکان هستند.',
    image: IMAGES.autumnKnitBoy,
    date: '۲۲ آذر ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    category: 'راهنمای استایل',
  },
  {
    id: 'blog-2',
    title: 'چرا پارچه‌های ارگانیک پنبه‌ای برای پوست حساس کودکان ضروری است؟',
    excerpt:
      'پوست لطیف کودکان به مراتب نازک‌تر و حساس‌تر از بزرگسالان است. شناخت الیاف طبیعی و تنفس‌پذیر سلامت پوست فرزندتان را تضمین می‌کند.',
    content:
      'هنگام خرید لباس کودک، اولین نکته‌ای که باید بررسی شود جنس پارچه است. الیاف مصنوعی مانند پلی‌استر خالص یا نایلون می‌توانند باعث ایجاد حساسیت، خارش و تعریق بیش از حد در کودکان شوند. در مقابل، پنبه ارگانیک (Organic Cotton) به دلیل نرمی بی‌نظیر، جریان هوای عالی و ضدحساسیت بودن، بهترین محافظ پوست کودک است. لباس‌های بافت و تریکو کیدومی با استفاده از مرغوب‌ترین نخ‌های پنبه‌ای بدون مواد شیمیایی مضر تولید می‌شوند تا کوچولوها در تمام طول روز راحت باشند.',
    image: IMAGES.modelCreamHoodie,
    date: '۱۵ آذر ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    category: 'سلامت و مراقبت',
  },
  {
    id: 'blog-3',
    title: 'چگونه ست کردن لباس‌های شاد به اعتماد به نفس کودک کمک می‌کند؟',
    excerpt:
      'آیا می‌دانید انتخاب لباس توسط خود کودک یا استفاده از رنگ‌های شاد و پرانرژی چه تأثیری بر رشد شخصیتی او دارد؟',
    content:
      'روانشناسان کودک معتقدند رنگ‌ها و لباس‌ها نقش مهمی در شکل‌گیری هویت مستقل کودکان دارند. وقتی به کودک اجازه می‌دهیم از میان رنگ‌های شاد و زنده (مثل زرد خردلی، مرجانی و آبی آسمانی) لباس خود را انتخاب کند، حس استقلال و اعتماد به نفس در او تقویت می‌شود. ترکیب لباس‌های راحت، بادوام و رنگارنگ نه‌تنها دنیای آن‌ها را پر از انرژی مثبت می‌کند، بلکه به آن‌ها می‌آموزد که سبک شخصی خود را دوست داشته باشند.',
    image: IMAGES.yellowEditorial,
    date: '۰۸ آذر ۱۴۰۵',
    readTime: '۶ دقیقه مطالعه',
    category: 'روانشناسی کودک',
  },
];

interface BlogSectionProps {
  onSelectCategory?: (category: string) => void;
}

export function BlogSection({}: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = (post: BlogPost) => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="blog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-[#E85D4A]">
              مجله و راهنمای والدین
            </span>
            <span className="font-latin text-[11px] font-semibold text-[#5F6368]/75">
              Kids Editorial &amp; Journal
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E1E] tracking-tight">
            داستان‌ها، نکات و ایده‌های ناب
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedPost(post)}
            className="group rounded-[28px] bg-white border border-black/[0.05] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#ECEEED]">
              <img
                src={post.image}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#1E1E1E] text-xs font-bold shadow-xs">
                {post.category}
              </span>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-4 text-xs text-[#5F6368]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="text-lg font-black text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors">
                <BookOpen className="w-4 h-4" />
                <span>مطالعه مقاله</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Article Reading Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              dir="rtl"
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-[32px] shadow-2xl border border-black/10 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[21/9] bg-[#ECEEED] shrink-0">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="بستن مقاله"
                  className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#1E1E1E] flex items-center justify-center shadow-md cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-xs text-[#5F6368]">
                    <span className="px-3 py-1 rounded-full bg-[#ECEEED] font-bold text-[#1E1E1E]">
                      {selectedPost.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{selectedPost.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{selectedPost.readTime}</span>
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-[#1E1E1E] leading-snug">
                    {selectedPost.title}
                  </h2>
                </div>

                <div className="prose prose-sm sm:prose max-w-none text-[#5F6368] leading-[2.1] space-y-4 text-sm sm:text-base">
                  <p className="font-semibold text-[#1E1E1E] text-base sm:text-lg">
                    {selectedPost.excerpt}
                  </p>
                  <p>{selectedPost.content}</p>
                </div>

                <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleShare(selectedPost)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ECEEED] hover:bg-[#163024] hover:text-white text-[#1E1E1E] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>لینک مقاله کپی شد!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" />
                        <span>اشتراک‌گذاری مقاله</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="px-6 py-2.5 rounded-xl bg-[#1E1E1E] text-white text-xs font-bold hover:bg-[#E85D4A] transition-colors cursor-pointer"
                  >
                    بستن
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
