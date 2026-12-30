import React, { useEffect, useState } from 'react';
import { Heart, Minus, Plus, Star, X, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORIES, UI_COPY } from '../data/storeData';
import { Language, Product } from '../types/store';
import { ProductArt } from './PharmacyArt';

interface ProductModalProps {
  product: Product | null;
  lang: Language;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (productId: string) => void;
  onAddMultipleToCart: (productId: string, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  lang,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddMultipleToCart,
}) => {
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
    setImgError(false);
    setQty(1);
  }, [product?.id]);

  if (!product) return null;

  const images =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.imageUrl
      ? [product.imageUrl]
      : [];
  const activeUrl = images[imgIndex % Math.max(1, images.length)];

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const fmt = (v: number) => v.toFixed(v % 1 === 0 ? 0 : 1);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <button
        type="button"
        aria-label="Close product details"
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] animate-fade cursor-pointer"
      />

      <div className="relative z-10 w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-sheet">
        {/* Top Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label={UI_COPY.close[lang]}
          className="absolute top-3.5 end-3.5 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto grid grid-cols-1 sm:grid-cols-2">
          {/* Interactive Multi-Photo Stage */}
          <div className="relative bg-[#FAFAFA] p-5 sm:p-7 flex flex-col items-center justify-center min-h-[260px] sm:min-h-[360px] gap-3">
            {product.discountBadge && (
              <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-[#B54268] text-white text-xs font-bold z-10">
                {product.discountBadge[lang]}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                if (images.length > 1) {
                  setImgError(false);
                  setImgIndex((prev) => (prev + 1) % images.length);
                }
              }}
              aria-label={product.name[lang]}
              className={`w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center focus:outline-none ${
                images.length > 1 ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              {activeUrl && !imgError ? (
                <img
                  key={activeUrl}
                  src={activeUrl}
                  alt={product.name[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain animate-fade"
                />
              ) : (
                <ProductArt variant={product.art} className="w-full h-full" />
              )}
            </button>

            {images.length > 1 && (
              <div className="flex items-center gap-2">
                {images.map((url, idx) => (
                  <button
                    key={`thumb-${idx}-${url}`}
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setImgIndex(idx);
                    }}
                    className={`w-12 h-12 rounded-lg overflow-hidden border-2 bg-white p-0.5 transition-all cursor-pointer ${
                      imgIndex === idx
                        ? 'border-[#B54268] shadow-xs'
                        : 'border-neutral-200 opacity-75 hover:opacity-100'
                    }`}
                    aria-label={`${lang === 'ar' ? 'صورة' : 'Photo'} ${idx + 1}`}
                  >
                    <img
                      src={url}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Module */}
          <div className="p-5 sm:p-6 flex flex-col">
            <p className="text-xs font-semibold text-[#B54268]">
              {product.brand} {category ? `· ${category.name[lang]}` : ''}
            </p>
            <h2 className="text-lg font-bold text-neutral-900 mt-1 leading-snug">
              {product.name[lang]}
            </h2>

            <div className="flex items-center gap-2 mt-2 text-xs text-neutral-600">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-600 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">({product.reviewCount})</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-medium">{UI_COPY.inStock[lang]}</span>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-[#B54268] tabular-nums">
                {fmt(product.price)} {UI_COPY.currency[lang]}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-neutral-400 line-through tabular-nums">
                  {fmt(product.originalPrice)} {UI_COPY.currency[lang]}
                </span>
              )}
            </div>

            <p className="text-xs text-neutral-600 mt-3 leading-relaxed">
              {product.description[lang]}
            </p>

            <div className="mt-4 pt-3 border-t border-neutral-100 text-xs space-y-1.5">
              <p>
                <span className="font-bold text-neutral-800">{UI_COPY.usageLabel[lang]}: </span>
                <span className="text-neutral-600">{product.usage[lang]}</span>
              </p>
              <p>
                <span className="font-bold text-neutral-800">{UI_COPY.sizeLabel[lang]}: </span>
                <span className="text-neutral-600">{product.sizeLabel}</span>
              </p>
            </div>

            <div className="mt-4 flex items-center gap-4 text-[11px] text-neutral-600">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B54268]" />
                {lang === 'ar' ? 'أصلي 100%' : 'Authentic'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#B54268]" />
                {lang === 'ar' ? 'توصيل سريع' : 'Express Delivery'}
              </span>
            </div>

            {/* Qty + Add + Fav */}
            <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center gap-2.5">
              <div className="flex items-center border border-neutral-200 rounded-full h-11 overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="w-9 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddMultipleToCart(product.id, qty);
                  setQty(1);
                  onClose();
                }}
                className="flex-1 h-11 rounded-full bg-[#B54268] hover:bg-[#8F2D4E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {UI_COPY.addToCart[lang]}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label="Save to favorites"
                className="w-11 h-11 rounded-full border border-neutral-200 flex items-center justify-center hover:border-[#B54268] transition-colors cursor-pointer shrink-0"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFavorite ? 'fill-[#B54268] text-[#B54268]' : 'text-neutral-500'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
