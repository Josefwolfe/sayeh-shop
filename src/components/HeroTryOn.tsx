import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import { ArrowLeft, Hand, Sparkles } from 'lucide-react';
import { OUTFITS, type OutfitItem } from '../data/outfits';

interface HeroTryOnProps {
  onOpenQuickView: (outfit: OutfitItem) => void;
  onExploreAll: () => void;
}

/**
 * Coordinates for magic luminous sparkles bursting along the garment transformation beam.
 */
const MAGIC_SPARKS = [
  { id: 1, x: '26%', y: '25%', delay: 0.04, size: 12, color: '#F4C430' },
  { id: 2, x: '72%', y: '28%', delay: 0.1, size: 10, color: '#FFFFFF' },
  { id: 3, x: '44%', y: '33%', delay: 0.16, size: 14, color: '#E85D4A' },
  { id: 4, x: '62%', y: '37%', delay: 0.22, size: 11, color: '#F4C430' },
  { id: 5, x: '28%', y: '41%', delay: 0.28, size: 9, color: '#FFFFFF' },
  { id: 6, x: '74%', y: '44%', delay: 0.34, size: 13, color: '#F4C430' },
  { id: 7, x: '38%', y: '49%', delay: 0.4, size: 11, color: '#E85D4A' },
  { id: 8, x: '56%', y: '53%', delay: 0.46, size: 14, color: '#FFFFFF' },
  { id: 9, x: '31%', y: '56%', delay: 0.52, size: 10, color: '#F4C430' },
  { id: 10, x: '68%', y: '58%', delay: 0.56, size: 12, color: '#E85D4A' },
];

/**
 * Borderless floating garment cutout rendered via an exact garment SVG silhouette
 * clipping directly onto the real fabric region of each outfit photo (zero card/box frame).
 */
function BorderlessGarmentCutout({
  outfit,
  isActive,
  isDragging,
}: {
  outfit: OutfitItem;
  isActive: boolean;
  isDragging: boolean;
}) {
  const clipId = `garment-clip-${outfit.id}`;

  // Garment-specific silhouette paths & precision crop coordinates so ONLY the garment fabric shows (no face/shorts)
  const config =
    outfit.id === 'red-plaid-shirt'
      ? {
          path: 'M38 14 L49 10 L60 15 L71 10 L82 14 L99 27 L107 79 L92 82 L85 45 L84 102 L36 102 L35 45 L28 82 L13 79 L21 27 Z',
          imgX: -60,
          imgY: -58,
          imgW: 240,
          imgH: 320,
        }
      : outfit.id === 'cream-minimal-hoodie'
        ? {
            path: 'M43 13 C48 4 72 4 77 13 L86 21 L101 31 L107 82 L92 85 L86 48 L85 101 L35 101 L34 48 L28 85 L13 82 L19 31 L34 21 Z',
            imgX: -60,
            imgY: -57,
            imgW: 240,
            imgH: 320,
          }
        : {
            // Oversized graphic tee ("URBAN WAVE 96")
            path: 'M40 16 C48 23 72 23 80 16 L96 22 L110 47 L93 56 L86 43 L85 102 L35 102 L34 43 L27 56 L10 47 L24 22 Z',
            imgX: -58,
            imgY: -60,
            imgW: 236,
            imgH: 315,
          };

  return (
    <div
      className="relative w-[84px] h-[84px] sm:w-[100px] sm:h-[100px] flex items-center justify-center"
      style={{
        filter: isDragging
          ? 'drop-shadow(0 18px 24px rgba(232,93,74,0.34)) drop-shadow(0 0 14px rgba(244,196,48,0.45))'
          : isActive
            ? 'drop-shadow(0 12px 18px rgba(232,93,74,0.28)) drop-shadow(0 0 8px rgba(244,196,48,0.32))'
            : 'drop-shadow(0 10px 14px rgba(30,30,30,0.16))',
      }}
    >
      <svg
        viewBox="0 0 120 112"
        className="w-full h-full overflow-visible pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={config.path} />
          </clipPath>
        </defs>

        {/* Real garment photograph clipped cleanly to the garment silhouette */}
        <g clipPath={`url(#${clipId})`}>
          <image
            href={outfit.garmentThumb}
            x={config.imgX}
            y={config.imgY}
            width={config.imgW}
            height={config.imgH}
            preserveAspectRatio="xMidYMid slice"
          />
        </g>

        {/* Delicate luminous contour highlight when active or dragging */}
        <path
          d={config.path}
          fill="none"
          stroke={isDragging ? '#F4C430' : isActive ? '#E85D4A' : 'rgba(255,255,255,0.55)'}
          strokeWidth={isDragging || isActive ? '2.2' : '1'}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HeroTryOn({ onOpenQuickView, onExploreAll }: HeroTryOnProps) {
  const [activeOutfitId, setActiveOutfitId] = useState<string>(OUTFITS[1].id);
  const [prevOutfitId, setPrevOutfitId] = useState<string>(OUTFITS[1].id);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  const [swapKey, setSwapKey] = useState(0);
  const [isTransforming, setIsTransforming] = useState(false);

  const dropZoneRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const transformTimerRef = useRef<number | null>(null);

  const activeOutfit =
    OUTFITS.find((item) => item.id === activeOutfitId) ?? OUTFITS[0];
  const prevOutfit =
    OUTFITS.find((item) => item.id === prevOutfitId) ?? activeOutfit;

  useEffect(() => {
    return () => {
      if (transformTimerRef.current) {
        window.clearTimeout(transformTimerRef.current);
      }
    };
  }, []);

  const checkPointerOverModel = (point: { x: number; y: number }): boolean => {
    const rect = dropZoneRef.current?.getBoundingClientRect();
    if (!rect) return false;
    const pad = 44;
    return (
      point.x >= rect.left - pad &&
      point.x <= rect.right + pad &&
      point.y >= rect.top - pad &&
      point.y <= rect.bottom + pad
    );
  };

  const selectOutfit = (id: string) => {
    if (id === activeOutfitId) {
      // Replay luminous shimmer gently if user clicks the already-worn garment
      setSwapKey((k) => k + 1);
      setIsTransforming(true);
      if (transformTimerRef.current) {
        window.clearTimeout(transformTimerRef.current);
      }
      transformTimerRef.current = window.setTimeout(() => {
        setIsTransforming(false);
      }, 950);
      return;
    }

    setPrevOutfitId(activeOutfitId);
    setActiveOutfitId(id);
    setSwapKey((k) => k + 1);
    setIsTransforming(true);

    if (transformTimerRef.current) {
      window.clearTimeout(transformTimerRef.current);
    }
    transformTimerRef.current = window.setTimeout(() => {
      setIsTransforming(false);
    }, 980);
  };

  const handleDragStart = (id: string) => {
    isDraggingRef.current = true;
    setDraggingId(id);
  };

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsOverDropZone(checkPointerOverModel(info.point));
  };

  const handleDragEnd = (
    id: string,
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const droppedOnModel = checkPointerOverModel(info.point);
    setDraggingId(null);
    setIsOverDropZone(false);

    if (droppedOnModel) {
      selectOutfit(id);
    }

    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 80);
  };

  const handleItemTap = (id: string) => {
    if (isDraggingRef.current) return;
    selectOutfit(id);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#ECEEED] pt-3 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* DESKTOP RIGHT / MOBILE SECOND: Editorial Copy + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-6 space-y-6 text-right"
          >
            {/* Kicker with Coral Dot */}
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#5F6368]">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[#E85D4A] shrink-0"
              />
              <span>آدم‌های کوچک، شخصیت‌های بزرگ</span>
            </div>

            {/* Two-Line Bold Editorial Headline */}
            <h1 className="text-[2.2rem] sm:text-[3.1rem] lg:text-[3.7rem] font-black text-[#1E1E1E] leading-[1.2] tracking-tight text-balance">
              ساخته شده برای ماجراهای
              <br />
              <span className="text-[#E85D4A]">بزرگِ</span> کوچولوها.
            </h1>

            {/* Warm Subtext */}
            <p className="text-sm sm:text-base font-light text-[#5F6368] leading-[1.9] max-w-lg">
              برای دونده‌ها، رویاپردازها و بچه‌هایی که توی هر چاله‌ی آبی می‌پرند. لباس‌های شادی که پا‌به‌پای بچگی می‌آیند.
            </p>

            {/* Primary Coral CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onExploreAll}
                className="inline-flex items-center gap-3 px-7 py-3.5 sm:py-4 rounded-2xl bg-[#E85D4A] hover:bg-[#d94d3a] text-white text-sm sm:text-[15px] font-semibold shadow-[0_14px_30px_rgba(232,93,74,0.28)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>شادی‌شان را پیدا کنیم</span>
                <ArrowLeft className="w-4 h-4" />
              </motion.button>

              <span className="font-latin text-xs text-[#7D8287] tracking-wide">
                SS / AW 2026 Collection
              </span>
            </div>
          </motion.div>

          {/* DESKTOP LEFT / MOBILE FIRST: Borderless Gamified Virtual Try-On */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative">
            <div className="relative flex items-center justify-center gap-2 sm:gap-5 min-h-[430px] sm:min-h-[550px] lg:min-h-[600px]">
              {/* Vertical 3-Outfit Borderless Floating Garments Panel */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="relative z-30 lg:order-2 flex flex-col items-center gap-2 sm:gap-2.5 w-[96px] sm:w-[116px] shrink-0"
              >
                <div className="text-center px-1 mb-0.5">
                  <p className="text-[11px] sm:text-xs font-bold text-[#1E1E1E] leading-snug">
                    لباس رو بکش و بنداز روی پسرک!
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2 sm:gap-3 w-full">
                  {OUTFITS.map((outfit) => {
                    const isActive = outfit.id === activeOutfit.id;
                    const isBeingDragged = draggingId === outfit.id;

                    return (
                      <motion.div
                        key={outfit.id}
                        drag
                        dragSnapToOrigin
                        dragElastic={0.26}
                        whileHover={{ scale: 1.09, y: -3 }}
                        whileTap={{ scale: 0.96 }}
                        whileDrag={{
                          scale: 1.24,
                          rotate: -6,
                          zIndex: 60,
                        }}
                        onDragStart={() => handleDragStart(outfit.id)}
                        onDrag={handleDrag}
                        onDragEnd={(e, info) => handleDragEnd(outfit.id, e, info)}
                        onClick={() => handleItemTap(outfit.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            selectOutfit(outfit.id);
                          }
                        }}
                        aria-label={`امتحان کردن ${outfit.name}`}
                        className={`relative flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none bg-transparent ${
                          isBeingDragged ? 'z-50' : 'z-20'
                        }`}
                      >
                        <BorderlessGarmentCutout
                          outfit={outfit}
                          isActive={isActive}
                          isDragging={isBeingDragged}
                        />

                        {/* Clean minimal floating label beneath garment (hides while dragging so ONLY the garment flies) */}
                        <span
                          className={`mt-0.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold transition-opacity duration-150 ${
                            isBeingDragged
                              ? 'opacity-0'
                              : isActive
                                ? 'text-[#E85D4A]'
                                : 'text-[#5F6368]'
                          }`}
                        >
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E85D4A]" />
                          )}
                          <span>{outfit.shortLabel}</span>
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="inline-flex items-center gap-1 text-[10px] text-[#5F6368] mt-1">
                  <Hand className="w-3 h-3 text-[#E85D4A]" />
                  <span>بکش یا لمس کن</span>
                </div>
              </motion.div>

              {/* Center Seamless Anchored Model Stage */}
              <div
                ref={dropZoneRef}
                className="relative lg:order-1 flex-1 flex flex-col items-center justify-center max-w-[390px] sm:max-w-[460px]"
              >
                {/* Luminous Torso Drop-Target Aura While Dragging */}
                <AnimatePresence>
                  {draggingId && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{
                        opacity: 1,
                        scale: isOverDropZone ? 1.05 : 0.98,
                      }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.22 }}
                      className="pointer-events-none absolute top-[18%] bottom-[34%] inset-x-[12%] rounded-[44px] z-20 flex items-start justify-center pt-3"
                      style={{
                        border: isOverDropZone
                          ? '2px dashed #E85D4A'
                          : '2px dashed rgba(232,93,74,0.45)',
                        background: isOverDropZone
                          ? 'radial-gradient(circle at 50% 45%, rgba(244,196,48,0.22), rgba(232,93,74,0.08) 60%, transparent 80%)'
                          : 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.35), transparent 75%)',
                      }}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold shadow-xs transition-colors ${
                          isOverDropZone
                            ? 'bg-[#E85D4A] text-white'
                            : 'bg-white/95 text-[#1E1E1E]'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>اینجا رها کن ✿</span>
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Soft Luminous Aura Glow Behind Torso During Outfit Change */}
                <AnimatePresence>
                  {isTransforming && (
                    <motion.div
                      key={`aura-${swapKey}`}
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{ opacity: [0, 0.9, 0], scale: [0.78, 1.12, 1.2] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.95, ease: 'easeOut', type: 'tween' }}
                      className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full z-0 blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(244,196,48,0.52) 0%, rgba(232,93,74,0.28) 48%, transparent 74%)',
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Seamless Full-Body Layered Model (No box, no abrupt vanish!) */}
                <motion.div
                  animate={{ scale: isOverDropZone ? 1.025 : 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="relative w-full aspect-[3/4] max-h-[530px] flex items-center justify-center"
                >
                  {/* Layer 1: Anchored previous outfit stays steady underneath during sweep */}
                  <img
                    src={prevOutfit.modelImage}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-contain hero-model-seamless select-none pointer-events-none"
                  />

                  {/* Layer 2: New outfit reveals smoothly from top downward behind luminous scanner beam */}
                  <motion.div
                    key={`reveal-${activeOutfit.id}-${swapKey}`}
                    initial={
                      swapKey > 0
                        ? { clipPath: 'inset(0% 0% 100% 0%)', filter: 'brightness(1.16)' }
                        : false
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', filter: 'brightness(1)' }}
                    transition={{
                      clipPath: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
                      filter: { duration: 0.9, ease: 'easeOut' },
                    }}
                    className="absolute inset-0 w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={activeOutfit.modelImage}
                      alt={activeOutfit.name}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="w-full h-full object-contain hero-model-seamless select-none pointer-events-none"
                    />
                  </motion.div>

                  {/* Layer 3: Sweeping Luminous Magic Light Beam + Sparkling Stars over the garment zone */}
                  <AnimatePresence>
                    {isTransforming && (
                      <div
                        key={`fx-${swapKey}`}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                      >
                        {/* Luminous Horizontal Magic Scanner Beam sweeping collar -> hem */}
                        <motion.div
                          initial={{ top: '18%', opacity: 0 }}
                          animate={{
                            top: ['18%', '64%'],
                            opacity: [0, 1, 1, 0],
                          }}
                          exit={{ opacity: 0 }}
                          transition={{
                            top: { duration: 0.76, ease: [0.22, 1, 0.36, 1], type: 'tween' },
                            opacity: {
                              duration: 0.84,
                              times: [0, 0.12, 0.82, 1],
                              ease: 'easeInOut',
                              type: 'tween',
                            },
                          }}
                          className="absolute left-[14%] right-[14%] -translate-y-1/2 flex flex-col items-center"
                        >
                          {/* Wide warm golden-coral halo */}
                          <div
                            className="w-full h-14 rounded-full blur-xl opacity-85"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent 0%, rgba(232,93,74,0.55) 22%, rgba(244,196,48,0.95) 50%, rgba(232,93,74,0.55) 78%, transparent 100%)',
                            }}
                          />
                          {/* Razor-bright luminous core line */}
                          <div
                            className="-mt-8 w-[92%] h-[3px] rounded-full shadow-[0_0_18px_4px_rgba(244,196,48,0.95)]"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent 0%, #F4C430 20%, #FFFFFF 50%, #F4C430 80%, transparent 100%)',
                            }}
                          />
                        </motion.div>

                        {/* Diagonal Satin Shimmer Glint across newly changed fabric */}
                        <motion.div
                          initial={{ x: '110%', opacity: 0 }}
                          animate={{ x: '-110%', opacity: [0, 0.55, 0] }}
                          transition={{
                            duration: 0.72,
                            delay: 0.28,
                            ease: 'easeInOut',
                            type: 'tween',
                          }}
                          className="absolute top-[22%] bottom-[38%] inset-x-[20%] rotate-12 blur-md"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), rgba(244,196,48,0.45), transparent)',
                          }}
                        />

                        {/* Luminous Magic Sparkles bursting gently along the garment */}
                        {MAGIC_SPARKS.map((spark) => (
                          <motion.span
                            key={spark.id}
                            initial={{ opacity: 0, scale: 0.2, y: 4, rotate: 0 }}
                            animate={{
                              opacity: [0, 1, 0],
                              scale: [0.3, 1.25, 0.2],
                              y: [4, -14, -24],
                              rotate: [0, 65, 120],
                            }}
                            transition={{
                              duration: 0.65,
                              delay: spark.delay,
                              ease: 'easeOut',
                              type: 'tween',
                            }}
                            style={{
                              left: spark.x,
                              top: spark.y,
                              color: spark.color,
                              fontSize: `${spark.size}px`,
                              textShadow: '0 0 10px rgba(244,196,48,0.9)',
                            }}
                            className="absolute leading-none select-none"
                          >
                            ✦
                          </motion.span>
                        ))}
                      </div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Floating Product Pill Below Model Feet */}
                <motion.button
                  key={`pill-${activeOutfit.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.28 }}
                  type="button"
                  onClick={() => onOpenQuickView(activeOutfit)}
                  className="relative z-30 -mt-3 sm:-mt-5 inline-flex items-center gap-3 px-4 sm:px-5 py-2.5 rounded-full bg-white hover:bg-[#1E1E1E] text-[#1E1E1E] hover:text-white shadow-[0_12px_30px_rgba(30,30,30,0.1)] border border-black/[0.06] text-xs sm:text-sm font-semibold transition-colors cursor-pointer group"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: activeOutfit.colorHex }}
                  />
                  <span>{activeOutfit.name}</span>
                  <ArrowLeft className="w-3.5 h-3.5 text-[#E85D4A] group-hover:text-[#F4C430] transition-transform group-hover:-translate-x-0.5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
