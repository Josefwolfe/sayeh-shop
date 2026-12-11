import { MARQUEE_ITEMS } from '../data/outfits';

export function MarqueeBar() {
  const repeatedItems = [
    ...MARQUEE_ITEMS,
    ...MARQUEE_ITEMS,
    ...MARQUEE_ITEMS,
    ...MARQUEE_ITEMS,
  ];

  return (
    <div
      dir="ltr"
      aria-label="شعارهای فروشگاه لباس کودک"
      className="marquee-wrapper w-full bg-[#F4C430] text-[#1E1E1E] py-3.5 overflow-hidden border-y border-black/[0.06] select-none"
    >
      <div className="animate-marquee flex items-center">
        {repeatedItems.map((phrase, idx) => (
          <div
            key={`${phrase}-${idx}`}
            className="inline-flex items-center gap-5 sm:gap-7 mx-3 sm:mx-4 shrink-0"
          >
            <span className="font-latin text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap">
              {phrase}
            </span>
            <span
              aria-hidden="true"
              className="text-sm sm:text-base leading-none text-[#1E1E1E]"
            >
              ✿
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
