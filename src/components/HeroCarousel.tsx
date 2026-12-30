import React, { useEffect, useRef } from 'react';
import { ShoppingBag } from 'lucide-react';
import { BRAND_CONFIG } from '../data/storeData';
import { Language } from '../types/store';

interface HeroCarouselProps {
  lang: Language;
  videoUrl: string;
  onExploreOffers: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  lang,
  videoUrl,
  onExploreOffers,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [videoUrl]);

  return (
    <section
      className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col justify-end overflow-hidden bg-[#3B0F21]"
      aria-label={BRAND_CONFIG.name[lang]}
    >
      {/* Full-Bleed Edge-to-Edge Autoplay Video — zero blurry sidebars or gaps */}
      <video
        ref={videoRef}
        key={videoUrl}
        src={videoUrl}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Balanced Lower Gradient Scrim for Crisp Headline Readability */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#210612]/88 via-[#2B0918]/32 to-transparent"
        aria-hidden="true"
      />

      {/* Clean Editorial Headline, CTA, and Brand Signature at the Bottom */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-8 pt-20 pb-6 sm:pb-9 flex flex-col items-center text-center text-white">
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.15] text-white max-w-3xl text-balance drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
          {lang === 'ar'
            ? 'جمالك يبدأ بالاختيار الصح'
            : 'Beauty Starts With The Right Choice'}
        </h1>

        <p className="text-xs sm:text-[15px] text-white/95 mt-2.5 max-w-lg leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.72)]">
          {lang === 'ar'
            ? 'أرقى منتجات التجميل والعناية بالبشرة الأصلية — SHEGLAM، KIKO Milano، Huda Beauty، SKIN1004 وMedicube.'
            : 'Authentic cosmetics & Korean skincare — SHEGLAM, KIKO Milano, Huda Beauty, SKIN1004 & Medicube.'}
        </p>

        <button
          type="button"
          onClick={onExploreOffers}
          className="mt-5 inline-flex items-center gap-2 px-7 py-2.5 sm:py-3 rounded-full bg-white text-[#8F2450] hover:bg-[#FFF0F5] text-xs sm:text-sm font-bold shadow-[0_10px_28px_rgba(0,0,0,0.38)] transition-transform active:scale-95 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{lang === 'ar' ? 'تسوقي العروض الآن' : 'Shop Offers Now'}</span>
        </button>

        {/* Brand name cleanly at the very bottom */}
        <p className="mt-4 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#FFE4EE]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
          {BRAND_CONFIG.name[lang]}
        </p>
      </div>
    </section>
  );
};

