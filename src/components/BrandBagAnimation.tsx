import React from 'react';
import { Language, Product } from '../types/store';
import { DR_MAHI_LOGO_URL, ProductArt } from './PharmacyArt';

interface BrandBagAnimationProps {
  catchEvent: { key: number; product: Product; quantity: number } | null;
  lang: Language;
  onOpenCart: () => void;
}

export const BrandBagAnimation: React.FC<BrandBagAnimationProps> = ({
  catchEvent,
  lang,
  onOpenCart,
}) => {
  if (!catchEvent) return null;

  const { product, quantity, key } = catchEvent;

  return (
    <div
      key={key}
      className="fixed inset-x-0 bottom-8 z-50 pointer-events-none flex flex-col items-center justify-end"
      aria-live="polite"
    >
      <div className="relative flex flex-col items-center">
        {/* Flying / Dropping Product Thumbnail falling right inside the bag */}
        <div className="animate-mahi-drop absolute -top-4 z-10 w-16 h-16 rounded-2xl bg-white shadow-xl border-2 border-[#F8CBE0] p-1.5 flex items-center justify-center">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name[lang]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-lg"
            />
          ) : (
            <ProductArt variant={product.art} className="w-full h-full" />
          )}
        </div>

        {/* Branded Dr. Mahi Cosmetics Boutique Shopping Bag */}
        <button
          type="button"
          onClick={onOpenCart}
          className="animate-mahi-bag pointer-events-auto relative flex flex-col items-center cursor-pointer focus:outline-none group"
          aria-label={lang === 'ar' ? 'فتح سلة التسوق' : 'Open shopping bag'}
        >
          {/* Quantity Catch Badge */}
          <span className="animate-mahi-badge absolute -top-3 -end-3 z-30 min-w-[30px] h-[30px] px-2 rounded-full bg-[#331420] text-[#FFF4E6] text-xs font-extrabold shadow-lg border-2 border-white flex items-center justify-center tabular-nums">
            +{quantity}
          </span>

          {/* Glossy Champagne Ribbon Handles */}
          <svg
            viewBox="0 0 120 34"
            className="animate-mahi-handle w-24 h-8 -mb-2.5 z-0 drop-shadow-xs"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 32C28 8 42 5 60 5s32 3 32 27"
              stroke="#FFE6C2"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M28 32C28 8 42 5 60 5s32 3 32 27"
              stroke="#E6B985"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>

          {/* Bag Body — Official Dr. Mahi Fuchsia Pink + Cream Logo */}
          <div className="relative z-20 w-36 h-34 rounded-b-2xl rounded-t-md bg-gradient-to-b from-[#EC3D7F] via-[#E63175] to-[#C81F60] shadow-[0_18px_40px_rgba(200,31,96,0.45)] border-t-[4px] border-[#FFDDF0]/60 overflow-hidden flex flex-col items-center justify-center px-2">
            {/* Subtle top bag opening lip shadow */}
            <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-b from-black/18 to-transparent" />
            {/* Side satin sheen */}
            <div className="absolute inset-y-0 start-0 w-3 bg-gradient-to-r from-white/18 to-transparent" />
            <div className="absolute inset-y-0 end-0 w-3 bg-gradient-to-l from-black/15 to-transparent" />

            {/* Official Dr Mahi Cosmetics Logo Artwork */}
            <img
              src={DR_MAHI_LOGO_URL}
              alt="Dr Mahi Cosmetics bag"
              referrerPolicy="no-referrer"
              className="w-28 h-24 object-contain drop-shadow-xs rounded-lg"
            />
          </div>

          {/* Caption Pill right under bag */}
          <div className="mt-2 px-4 py-1.5 rounded-full bg-[#331420]/95 text-white text-[11px] font-semibold shadow-lg whitespace-nowrap max-w-[82vw] truncate">
            {lang === 'ar'
              ? `أُضيف إلى شنطة د. ماهي · ${product.name.ar}`
              : `Added to Dr. Mahi bag · ${product.name.en}`}
          </div>
        </button>
      </div>
    </div>
  );
};
