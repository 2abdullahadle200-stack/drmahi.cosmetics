import React, { useState } from 'react';
import { Heart, Minus, Plus, Eye } from 'lucide-react';
import { UI_COPY } from '../data/storeData';
import { Language, Product } from '../types/store';
import { ProductArt } from './PharmacyArt';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isFavorite: boolean;
  isTaken?: boolean;
  cartQty: number;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onUpdateQty: (productId: string, nextQty: number) => void;
  onSelect: (product: Product) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isFavorite,
  isTaken = false,
  cartQty,
  onToggleFavorite,
  onAddToCart,
  onUpdateQty,
  onSelect,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const images =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.imageUrl
      ? [product.imageUrl]
      : [];
  const hasMultipleImages = images.length > 1;
  const activeImageUrl = images[imageIndex % Math.max(1, images.length)];

  const handleImageClick = () => {
    if (hasMultipleImages) {
      setImgError(false);
      setImageIndex((prev) => (prev + 1) % images.length);
    } else {
      onSelect(product);
    }
  };

  const formatPrice = (val: number) =>
    val.toFixed(val % 1 === 0 ? 0 : 1);

  return (
    <article
      className={`group relative flex flex-col rounded-xl transition-all duration-500 overflow-hidden h-full ${
        isTaken
          ? 'bg-[#FFF5F9] border-2 border-dashed border-[#E8A9C2] shadow-none'
          : 'bg-white border border-neutral-200/90 hover:border-neutral-300 hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]'
      } ${className}`}
    >
      {/* Empty-Shelf Overlay Shown Briefly While Item Is Taken Into The Bag */}
      <div
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center transition-all duration-300 pointer-events-none ${
          isTaken ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        aria-hidden={!isTaken}
      >
        <div className="w-12 h-12 rounded-full bg-[#FAE0E8] text-[#B54268] flex items-center justify-center mb-2 shadow-xs">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <p className="text-xs font-bold text-[#8F2D4E]">
          {lang === 'ar' ? 'في شنطتك الآن' : 'In your bag'}
        </p>
        <p className="text-[10px] text-[#B54268]/80 mt-0.5">
          {lang === 'ar' ? 'راجع للرف بعد لحظة...' : 'Restocking shelf...'}
        </p>
      </div>

      {/* Real Card Body — smoothly lifts away when taken into the bag */}
      <div
        className={`flex flex-col flex-1 transition-all duration-500 ${
          isTaken
            ? 'opacity-0 scale-75 -translate-y-6 pointer-events-none'
            : 'opacity-100 scale-100 translate-y-0'
        }`}
      >
        {/* Image Stage */}
        <div className="relative bg-white p-3 pt-4 pb-5 aspect-[4/3.8] flex items-center justify-center overflow-hidden">
          {/* Top-left discount & top-seller badges */}
          <div className="absolute top-2.5 start-2.5 z-10 flex flex-col items-start gap-1 pointer-events-none">
            {product.discountBadge && (
              <span className="px-2.5 py-1 rounded-full bg-[#B54268] text-white text-[10px] font-bold leading-none shadow-xs whitespace-nowrap">
                {product.discountBadge[lang]}
              </span>
            )}
            {product.isTopSeller && (
              <span className="px-2.5 py-1 rounded-full bg-[#D14B75] text-white text-[10px] font-bold leading-none shadow-xs whitespace-nowrap">
                {UI_COPY.topSeller[lang]}
              </span>
            )}
          </div>

          {/* Top-right favorite heart */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(product.id);
            }}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            className="absolute top-1.5 end-1.5 z-10 w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100/80 transition-colors cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorite
                  ? 'fill-[#B54268] text-[#B54268]'
                  : 'text-neutral-400 fill-neutral-300/60 hover:text-[#B54268]'
              }`}
            />
          </button>

          {/* Product Image — tapping cycles Photo 1 -> Photo 2 -> Photo 1 when multiple photos exist */}
          <button
            type="button"
            onClick={handleImageClick}
            className="w-full h-full flex items-center justify-center cursor-pointer focus:outline-none"
            aria-label={
              hasMultipleImages
                ? lang === 'ar'
                  ? `عرض صورة أخرى لـ ${product.name.ar}`
                  : `Switch photo for ${product.name.en}`
                : product.name[lang]
            }
            title={
              hasMultipleImages
                ? lang === 'ar'
                  ? 'اضغطي للتبديل بين صور المنتج'
                  : 'Tap to switch product photo'
                : undefined
            }
          >
            {activeImageUrl && !imgError ? (
              <img
                key={activeImageUrl}
                src={activeImageUrl}
                alt={product.name[lang]}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 animate-fade"
              />
            ) : (
              <div className="w-[82%] h-[82%] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <ProductArt variant={product.art} className="w-full h-full" />
              </div>
            )}
          </button>

          {/* Multi-Image Dots Indicator — signals tap-to-flip gallery cleanly */}
          {hasMultipleImages && (
            <div
              className="absolute bottom-1.5 inset-x-0 flex items-center justify-center gap-1.5 z-10"
              aria-hidden="true"
            >
              {images.map((url, idx) => (
                <button
                  key={`${product.id}-dot-${idx}-${url}`}
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.stopPropagation();
                    setImgError(false);
                    setImageIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    imageIndex === idx
                      ? 'w-4 bg-[#B54268]'
                      : 'w-1.5 bg-[#E6B8CA] hover:bg-[#C97B98]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 px-3 pb-3 pt-1.5 border-t border-neutral-100">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-start cursor-pointer focus:outline-none"
        >
          <h3 className="text-[13px] font-semibold text-neutral-900 leading-snug line-clamp-2 min-h-[36px] group-hover:text-[#B54268] transition-colors">
            {product.name[lang]}
          </h3>
        </button>

        <p className="text-[11px] text-neutral-500 mt-1 truncate">
          {product.brand} · {product.sizeLabel}
        </p>

        {/* Price baseline aligned (0 EGP for trial version) */}
        <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-bold text-[#B54268] tabular-nums whitespace-nowrap">
            {formatPrice(product.price)} {UI_COPY.currency[lang]}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-neutral-400 line-through tabular-nums whitespace-nowrap">
              {formatPrice(product.originalPrice)} {UI_COPY.currency[lang]}
            </span>
          )}
        </div>

        {/* Bottom Action Row matching video (quick-view icon + solid crimson + square) */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect(product)}
            aria-label="Quick view details"
            className="w-9 h-9 rounded-lg border border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:border-neutral-400 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <Eye className="w-4 h-4" />
          </button>

          {cartQty > 0 ? (
            <div className="flex items-center h-9 rounded-lg bg-[#B54268] text-white overflow-hidden shrink-0">
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, cartQty - 1)}
                aria-label="Decrease quantity"
                className="w-8 h-full flex items-center justify-center hover:bg-[#8F2D4E] transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-xs font-bold tabular-nums min-w-[24px] text-center">
                {cartQty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(product.id, cartQty + 1)}
                aria-label="Increase quantity"
                className="w-8 h-full flex items-center justify-center hover:bg-[#8F2D4E] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product.id)}
              aria-label={UI_COPY.addToCart[lang]}
              className="w-10 h-9 rounded-lg bg-[#B54268] hover:bg-[#8F2D4E] active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
      </div>
    </article>
  );
};
