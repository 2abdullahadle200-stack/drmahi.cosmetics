import React from 'react';
import { UI_COPY } from '../data/storeData';
import { Language, Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface TabbedProductSectionProps {
  title: string;
  products: Product[];
  lang: Language;
  favorites: string[];
  takenProductIds?: Record<string, boolean>;
  getCartQty: (productId: string) => number;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onUpdateQty: (productId: string, nextQty: number) => void;
  onSelectProduct: (product: Product) => void;
  onViewAll: () => void;
}

export const TabbedProductSection: React.FC<TabbedProductSectionProps> = ({
  title,
  products,
  lang,
  favorites,
  takenProductIds = {},
  getCartQty,
  onToggleFavorite,
  onAddToCart,
  onUpdateQty,
  onSelectProduct,
  onViewAll,
}) => {
  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
      {/* Signature Folder-Tab Header matching the video */}
      <div className="flex items-end justify-between gap-3">
        <div className="bg-[#F6F6F7] border-t-[3px] border-x border-[#B54268] border-x-neutral-200/80 rounded-t-md px-5 sm:px-7 py-2.5 sm:py-3 relative z-10 -mb-px">
          <h2 className="text-lg sm:text-xl font-bold text-[#B54268] tracking-tight whitespace-nowrap">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="mb-2 px-5 py-2 rounded-full bg-[#331420] text-white text-xs sm:text-sm font-semibold hover:bg-[#B54268] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {UI_COPY.viewAll[lang]}
        </button>
      </div>

      {/* Tab Body Panel */}
      <div className="bg-[#F6F6F7] border border-neutral-200/80 rounded-b-xl rounded-se-xl p-3 sm:p-5">
        <div className="flex lg:grid lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
          {products.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="w-[218px] sm:w-[248px] lg:w-auto shrink-0 snap-start"
            >
              <ProductCard
                product={product}
                lang={lang}
                isFavorite={favorites.includes(product.id)}
                isTaken={Boolean(takenProductIds[product.id])}
                cartQty={getCartQty(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onUpdateQty={onUpdateQty}
                onSelect={onSelectProduct}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
