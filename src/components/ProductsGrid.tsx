import { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Plus } from 'lucide-react';
import { ProductFilter, ProductItem } from '../data/products';
import { formatToman } from '../data/outfits';

interface ProductsGridProps {
  productsList: ProductItem[];
  activeFilter: ProductFilter;
  onChangeFilter: (filter: ProductFilter) => void;
  onOpenProduct: (product: ProductItem) => void;
  onQuickAdd: (product: ProductItem) => void;
}

const FILTER_TABS: Array<{ id: ProductFilter; label: string }> = [
  { id: 'all', label: 'همه' },
  { id: 'featured', label: 'محصولات ویژه' },
  { id: 'new', label: 'تازه‌ها' },
  { id: 'sale', label: 'تخفیف‌دارها' },
  { id: 'cheapest', label: 'ارزان‌ترین‌ها' },
  { id: 'boys', label: 'پسرانه' },
  { id: 'girls', label: 'دخترانه' },
  { id: 'accessories', label: 'اکسسوری و کلاه' },
  { id: 'party', label: 'مهمانی' },
  { id: 'autumn', label: 'پاییزه' },
  { id: 'street', label: 'خیابانی' },
];

export function ProductsGrid({
  productsList,
  activeFilter,
  onChangeFilter,
  onOpenProduct,
  onQuickAdd,
}: ProductsGridProps) {
  const filteredProducts = useMemo(() => {
    const list = [...productsList];
    switch (activeFilter) {
      case 'featured':
        return list.filter((p) => p.isFeatured);
      case 'new':
        return list.filter((p) => p.isNew);
      case 'sale':
        return list.filter((p) => p.isOnSale || Boolean(p.oldPrice));
      case 'cheapest':
        return list.sort((a, b) => a.price - b.price);
      case 'boys':
        return list.filter((p) => p.gender === 'boys' || p.gender === 'unisex');
      case 'girls':
        return list.filter((p) => p.gender === 'girls' || p.gender === 'unisex');
      case 'accessories':
        return list.filter(
          (p) =>
            p.genderLabel === 'اکسسوری و کلاه' ||
            p.id.includes('beanie') ||
            p.id.includes('bucket') ||
            p.name.includes('کلاه') ||
            p.name.includes('شال')
        );
      case 'party':
        return list.filter((p) => p.occasions.includes('party'));
      case 'autumn':
        return list.filter((p) => p.occasions.includes('autumn'));
      case 'street':
        return list.filter((p) => p.occasions.includes('street'));
      case 'all':
      default:
        return list;
    }
  }, [productsList, activeFilter]);

  return (
    <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-[#E85D4A]">
              یافته‌های تازه، ذهن‌های شاد
            </span>
            <span className="font-latin text-[11px] font-semibold tracking-wide text-[#5F6368]/75">
              New finds, happy minds
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E1E] tracking-tight">
            لباس‌های کوچک. محبوب‌های بزرگ.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onChangeFilter('all')}
          className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-bold text-[#1E1E1E] hover:text-[#E85D4A] transition-colors cursor-pointer group"
        >
          <span>خرید از کالکشن</span>
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </button>
      </div>

      {/* Horizontal Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeFilter(tab.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1E1E1E] text-white shadow-xs'
                  : 'bg-white text-[#5F6368] hover:text-[#1E1E1E] hover:bg-white/90 border border-black/[0.05]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Minimal 4-Column Desktop / 2-Column Mobile Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
        {filteredProducts.map((product, index) => (
          <motion.article
            key={product.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col"
          >
            {/* Vertical 3:4 Image Card */}
            <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden bg-white border border-black/[0.04] mb-3.5">
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="w-full h-full block cursor-pointer focus:outline-none"
                aria-label={`مشاهده ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </button>

              {/* Subtle Top Badges */}
              {product.isOnSale && (
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#E85D4A] text-white text-[11px] font-bold shadow-xs pointer-events-none">
                  تخفیف‌دار
                </span>
              )}

              {product.extraColorsCount > 0 && (
                <span
                  dir="ltr"
                  className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#1E1E1E] text-[11px] font-bold shadow-xs pointer-events-none"
                >
                  <span
                    className="w-2 h-2 rounded-full border border-black/15"
                    style={{ backgroundColor: product.colorHex }}
                  />
                  <span>+{product.extraColorsCount}</span>
                </span>
              )}

              {/* Circular Quick-Add (+) Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickAdd(product);
                }}
                aria-label={`افزودن سریع ${product.name} به سبد خرید`}
                title="افزودن سریع به سبد خرید"
                className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-white/95 hover:bg-[#E85D4A] text-[#1E1E1E] hover:text-white shadow-[0_8px_20px_rgba(0,0,0,0.12)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Strictly 3 Clean Minimal Info Lines */}
            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="text-right space-y-1 px-0.5 cursor-pointer"
            >
              {/* Line 1: Product Name */}
              <h3 className="text-sm sm:text-[15px] font-bold text-[#1E1E1E] group-hover:text-[#E85D4A] transition-colors truncate">
                {product.name}
              </h3>

              {/* Line 2: Gender · Size Count */}
              <p className="text-xs text-[#5F6368]">
                {product.genderLabel} · {product.sizes.length.toLocaleString('fa-IR')} سایز
              </p>

              {/* Line 3: Price (with strikethrough oldPrice if on sale) */}
              <div className="flex items-baseline gap-2 pt-0.5 tabular-nums">
                <span className="text-sm font-extrabold text-[#1E1E1E]">
                  {formatToman(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="text-xs text-[#8C9095] line-through">
                    {formatToman(product.oldPrice)}
                  </span>
                )}
              </div>
            </button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
