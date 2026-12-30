import React from 'react';
import { UI_COPY } from '../data/storeData';
import { ActiveIngredient, Language, MiniPromoCard } from '../types/store';
import { ProductArt } from './PharmacyArt';

interface SpecialOffersBannerProps {
  lang: Language;
  onExplore: () => void;
  onOpenGiftOffer: () => void;
}

export const SpecialOffersBanner: React.FC<SpecialOffersBannerProps> = ({
  lang,
  onExplore,
  onOpenGiftOffer,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-2">
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#5B1732] via-[#A6345B] to-[#4A1429] px-5 sm:px-10 py-10 sm:py-14 text-center text-white shadow-[0_18px_46px_rgba(91,23,50,0.28)] min-h-[255px] sm:min-h-[290px] flex items-center justify-center">
      {/* Subtle geometric radial accents */}
      <div
        className="pointer-events-none absolute -top-16 -start-16 w-48 h-48 rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -end-12 w-56 h-56 rounded-full border border-[#F4D6C8]/15"
        aria-hidden="true"
      />

      {/* Ambient VIP Rose-Gold Spotlight Glows */}
      <div
        className="pointer-events-none absolute start-[4%] sm:start-[9%] top-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 rounded-full bg-[#FF8EB4]/25 blur-3xl animate-vip-aura"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute end-[4%] sm:end-[9%] top-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 rounded-full bg-[#FAD2B8]/22 blur-3xl animate-vip-aura"
        aria-hidden="true"
      />

      {/* VIP Soaring Product 1: Bioderma Sébium Gel Moussant (Left / Start) */}
      <div
        className="pointer-events-none select-none absolute start-1 sm:start-6 lg:start-12 bottom-3 sm:bottom-5 z-0 w-24 sm:w-32 lg:w-40 opacity-90 sm:opacity-100"
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/vip_bioderma_cutout.png"
          alt=""
          className="w-full h-auto object-contain animate-vip-fly-left drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* VIP Soaring Product 2: KIKO Milano Mascara (Right / End) */}
      <div
        className="pointer-events-none select-none absolute end-1 sm:end-6 lg:end-12 bottom-3 sm:bottom-5 z-0 w-24 sm:w-32 lg:w-40 opacity-90 sm:opacity-100"
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/vip_kiko_cutout.png"
          alt=""
          className="w-full h-auto object-contain animate-vip-fly-right drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
        />
      </div>

      <div className="relative z-10 max-w-xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-wide text-[#FFF8FA] drop-shadow-[0_3px_14px_rgba(0,0,0,0.35)]">
          {UI_COPY.specialOffersTitle[lang]}
        </h2>
        <p className="text-[11px] sm:text-xs tracking-[0.18em] text-[#FCE0D4] mt-2 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
          {UI_COPY.specialOffersEyebrow[lang]}
        </p>
        <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={onExplore}
            className="px-6 py-2.5 rounded-full border border-white/55 bg-black/30 backdrop-blur-xs hover:bg-white hover:text-[#681C39] text-white text-xs font-semibold tracking-wider transition-colors cursor-pointer"
          >
            {UI_COPY.shopNow[lang]} {lang === 'ar' ? '←' : '→'}
          </button>
          <button
            type="button"
            onClick={onOpenGiftOffer}
            className="px-6 py-2.5 rounded-full bg-[#F4D6C8] text-[#331420] hover:bg-white text-xs font-bold shadow-md transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'شاهد عرض المجموعة 50%' : 'View 50% Collection Offer'}
          </button>
        </div>
      </div>
    </div>
  </section>
);

interface MiniPromoStripProps {
  promos: MiniPromoCard[];
  lang: Language;
  onSelectPromo: (categoryId: string) => void;
}

export const MiniPromoStrip: React.FC<MiniPromoStripProps> = ({
  promos,
  lang,
  onSelectPromo,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {promos.map((promo) => (
        <button
          key={promo.id}
          type="button"
          onClick={() => onSelectPromo(promo.targetCategory)}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF9FB] via-[#FDF1F5] to-[#F7E0E8] p-2.5 sm:p-3 text-start border border-rose-200/65 hover:border-[#B54268]/45 hover:shadow-[0_14px_30px_rgba(181,66,104,0.14)] transition-all cursor-pointer flex flex-col justify-between gap-2.5"
        >
          <div className="flex flex-col min-w-0 px-1 pt-0.5">
            <span className="block text-[11px] font-semibold text-[#5A3946] leading-snug truncate">
              {promo.title[lang]}
            </span>
            <span
              className="block text-xl sm:text-2xl font-extrabold leading-tight mt-0.5 tabular-nums"
              style={{ color: promo.accentColor }}
            >
              {promo.badge[lang]}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium text-[#7B4F60] mt-0.5">
              {promo.sublabel[lang]}
            </span>
          </div>

          <div className="relative w-full aspect-[4/3] rounded-xl bg-white border border-rose-100/90 overflow-hidden shadow-xs flex items-center justify-center p-1.5">
            {promo.imageUrl ? (
              <img
                src={promo.imageUrl}
                alt={promo.title[lang]}
                loading="lazy"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex items-end justify-center w-full h-full p-2">
                <ProductArt variant={promo.artPrimary} className="w-14 h-14" />
                <ProductArt variant={promo.artSecondary} className="w-12 h-12 -ms-4" />
              </div>
            )}
          </div>
        </button>
      ))}
    </div>
  </section>
);

interface ActiveIngredientsGridProps {
  ingredients: ActiveIngredient[];
  lang: Language;
  selectedIngredientId: string | null;
  onSelectIngredient: (id: string) => void;
}

const INGREDIENT_STYLE_MAP: Record<
  ActiveIngredient['id'],
  { bg: string; ring: string; border: string; imageUrl: string; tag: { ar: string; en: string } }
> = {
  centella: {
    bg: 'from-[#F1F6F1] via-[#F7FAF7] to-[#E5EFE7]',
    ring: 'ring-[#3D6E52]/18',
    border: 'border-[#CFE0D3]',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.05_PM_1__6ce1235d.jpeg',
    tag: { ar: 'تهدئة وترطيب', en: 'Soothing Care' },
  },
  pdrn: {
    bg: 'from-[#FCF0F4] via-[#FEF6F9] to-[#F5DDE6]',
    ring: 'ring-[#B54268]/20',
    border: 'border-[#EED2DC]',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.04_PM_1__755d52d3.jpeg',
    tag: { ar: 'نضارة وردية', en: 'Pink Glow' },
  },
  niacinamide: {
    bg: 'from-[#FBF5EC] via-[#FEFAF3] to-[#F3E5D0]',
    ring: 'ring-[#C08B5C]/20',
    border: 'border-[#EAD8BE]',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.07_PM_0c18fe66.jpeg',
    tag: { ar: 'تصفية وتوازن', en: 'Clear Balance' },
  },
  glycolic: {
    bg: 'from-[#FAF1EE] via-[#FDF7F5] to-[#F2DFD8]',
    ring: 'ring-[#B86A54]/20',
    border: 'border-[#E9CEC4]',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.13_PM_ab7317d7.jpeg',
    tag: { ar: 'تجديد وإشراقة', en: 'Smooth Glow' },
  },
};

export const ActiveIngredientsGrid: React.FC<ActiveIngredientsGridProps> = ({
  ingredients,
  lang,
  selectedIngredientId,
  onSelectIngredient,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-7">
    <h2 className="text-xl sm:text-2xl font-bold text-[#B54268] tracking-tight mb-4">
      {UI_COPY.shopByIngredient[lang]}
    </h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {ingredients.map((item) => {
        const style = INGREDIENT_STYLE_MAP[item.id] ?? INGREDIENT_STYLE_MAP.pdrn;
        const isActive = selectedIngredientId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectIngredient(item.id)}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${style.bg} px-3.5 py-5 sm:py-6 text-center border transition-all cursor-pointer group flex flex-col items-center ${
              isActive
                ? 'border-[#B54268] ring-2 ring-[#B54268]/25 shadow-md'
                : `${style.border} hover:border-[#B54268]/45 hover:shadow-[0_12px_26px_rgba(181,66,104,0.12)]`
            }`}
          >
            {/* Refined circular beauty product visual — zero pharmacy pills */}
            <div
              className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-4 ${style.ring} border-2 border-white shadow-sm mb-3 transition-transform duration-300 group-hover:scale-105 bg-white`}
            >
              <img
                src={style.imageUrl}
                alt={item.name[lang]}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <span className="text-[10px] font-semibold tracking-wider text-[#8F2D4E]/80 uppercase">
              {style.tag[lang]}
            </span>
            <span className="relative z-10 block text-sm sm:text-base font-bold text-[#331420] group-hover:text-[#B54268] transition-colors mt-0.5">
              {item.name[lang]}
            </span>
            <span className="relative z-10 block text-[11px] text-[#6B4B58] mt-1 leading-snug">
              {item.subtitle[lang]}
            </span>
          </button>
        );
      })}
    </div>
  </section>
);

interface DualPromoBannersProps {
  lang: Language;
  onSelectCategory: (categoryId: string) => void;
}

export const DualPromoBanners: React.FC<DualPromoBannersProps> = ({
  lang,
  onSelectCategory,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      <button
        type="button"
        onClick={() => onSelectCategory('makeup')}
        className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#7A2848] via-[#B54268] to-[#D47292] text-white p-5 sm:p-7 flex items-center justify-between gap-4 text-start hover:shadow-md transition-all cursor-pointer"
      >
        <div className="max-w-[260px]">
          <p className="text-[11px] font-semibold text-rose-100">
            {lang === 'ar' ? 'الميك أب الأصلي' : 'Authentic Makeup'}
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold leading-tight mt-1">
            {lang === 'ar' ? 'SHEGLAM & KIKO' : 'SHEGLAM & KIKO'}
          </p>
          <p className="text-xs text-rose-100/90 mt-1.5">
            {lang === 'ar' ? 'باليتات، ليب جلوس، بلاشر وماسكارا أصلية' : 'Palettes, lip gloss, blush & mascara'}
          </p>
        </div>
        <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden shadow-md ring-2 ring-white/40 transition-transform duration-300 group-hover:scale-105">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.10_PM_3434ddf8.jpeg"
            alt="SHEGLAM"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </button>

      <button
        type="button"
        onClick={() => onSelectCategory('korean')}
        className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#6F1F3E] via-[#9E3158] to-[#B54268] text-white p-5 sm:p-7 flex items-center justify-between gap-4 text-start hover:shadow-md transition-all cursor-pointer"
      >
        <div className="max-w-[260px]">
          <p className="text-[11px] font-semibold text-rose-100">
            {lang === 'ar' ? 'العناية الكورية بالبشرة' : 'Korean Skincare'}
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold leading-tight mt-1">
            {lang === 'ar' ? 'SKIN1004 & Medicube' : 'SKIN1004 & Medicube'}
          </p>
          <p className="text-xs text-rose-100/90 mt-1.5">
            {lang === 'ar' ? 'مجموعات السنتيلا وسيروم PDRN لبشرة زجاجية' : 'Centella lines & PDRN peptides for glass skin'}
          </p>
        </div>
        <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden shadow-md ring-2 ring-white/40 transition-transform duration-300 group-hover:scale-105">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.04_PM_1__755d52d3.jpeg"
            alt="Medicube"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </button>
    </div>
  </section>
);
