import React, { useState } from 'react';
import { MapPin, Clock, Heart, Package, Globe, BookOpen, X } from 'lucide-react';
import {
  BRANCH_LIST,
  BRAND_POSTERS,
  CATEGORIES,
  MAGAZINE_ARTICLES,
  UI_COPY,
} from '../data/storeData';
import { Category, Language, OrderRecord, Product } from '../types/store';
import { ProductArt } from './PharmacyArt';
import { ProductCard } from './ProductCard';
import { BrandGallery } from './BrandGallery';

interface CategoriesViewProps {
  categories: Category[];
  lang: Language;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  categories,
  lang,
  onSelectCategory,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
    <h1 className="text-2xl font-bold text-[#B54268] mb-6">{UI_COPY.categories[lang]}</h1>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelectCategory(cat.id)}
          className="group bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col items-center text-center hover:border-[#B54268]/40 hover:shadow-md transition-all cursor-pointer"
        >
          <div className="w-24 h-24 rounded-full bg-[#FAE0E8] p-2.5 overflow-hidden ring-4 ring-white shadow-sm mb-3 transition-transform group-hover:scale-105">
            {cat.imageUrl ? (
              <img
                src={cat.imageUrl}
                alt={cat.name[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <ProductArt variant={cat.art} className="w-full h-full" />
            )}
          </div>
          <span className="text-sm font-bold text-neutral-900 group-hover:text-[#B54268] transition-colors">
            {cat.name[lang]}
          </span>
          <span className="text-xs text-neutral-500 mt-1 tabular-nums">
            {cat.itemCount} {lang === 'ar' ? 'منتج' : 'items'}
          </span>
        </button>
      ))}
    </div>
  </section>
);

interface FilteredCatalogViewProps {
  title: string;
  products: Product[];
  lang: Language;
  favorites: string[];
  takenProductIds?: Record<string, boolean>;
  getCartQty: (id: string) => number;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
  onSelectProduct: (p: Product) => void;
  onClearFilter?: () => void;
}

export const FilteredCatalogView: React.FC<FilteredCatalogViewProps> = ({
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
  onClearFilter,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
    <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
      <div>
        <h1 className="text-2xl font-bold text-[#B54268]">{title}</h1>
        <p className="text-xs text-neutral-500 mt-1 tabular-nums">
          {products.length} {lang === 'ar' ? 'منتج متوفر' : 'products available'}
        </p>
      </div>
      {onClearFilter && (
        <button
          type="button"
          onClick={onClearFilter}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-300 text-xs font-semibold text-neutral-800 hover:border-[#B54268] hover:text-[#B54268] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>{UI_COPY.resetFilter[lang]}</span>
        </button>
      )}
    </div>

    {products.length === 0 ? (
      <div className="bg-[#F7F7F8] rounded-2xl p-10 text-center text-sm text-neutral-500">
        {UI_COPY.noResults[lang]}
      </div>
    ) : (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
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
        ))}
      </div>
    )}
  </section>
);

interface MoreViewProps {
  lang: Language;
  onToggleLang: () => void;
  favorites: Product[];
  orders: OrderRecord[];
  getCartQty: (id: string) => number;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
  onSelectProduct: (p: Product) => void;
}

export const MoreView: React.FC<MoreViewProps> = ({
  lang,
  onToggleLang,
  favorites,
  orders,
  getCartQty,
  onToggleFavorite,
  onAddToCart,
  onUpdateQty,
  onSelectProduct,
}) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-8">
    {/* Language Card */}
    <div className="bg-white border border-neutral-200 rounded-2xl p-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center">
          <Globe className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-neutral-900">
            {lang === 'ar' ? 'اللغة والاتجاه' : 'Language & Direction'}
          </h2>
          <p className="text-xs text-neutral-500">
            {lang === 'ar' ? 'العربية (RTL)' : 'English (LTR)'}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onToggleLang}
        className="px-4 py-2 rounded-full bg-[#331420] text-white text-xs font-semibold hover:bg-[#B54268] transition-colors cursor-pointer"
      >
        {lang === 'en' ? 'العربية' : 'English'}
      </button>
    </div>

    {/* Saved Favorites */}
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Heart className="w-5 h-5 text-[#B54268]" />
        <h2 className="text-lg font-bold text-neutral-900">{UI_COPY.favorites[lang]}</h2>
      </div>
      {favorites.length === 0 ? (
        <p className="text-xs text-neutral-500 bg-[#F7F7F8] rounded-xl p-5">
          {lang === 'ar'
            ? 'لم تقم بحفظ أي منتجات في المفضلة بعد.'
            : 'No saved favorite products yet. Tap the heart icon on any item.'}
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {favorites.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              lang={lang}
              isFavorite
              cartQty={getCartQty(p.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onUpdateQty={onUpdateQty}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>

    {/* Order History */}
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Package className="w-5 h-5 text-[#B54268]" />
        <h2 className="text-lg font-bold text-neutral-900">{UI_COPY.orders[lang]}</h2>
      </div>
      {orders.length === 0 ? (
        <p className="text-xs text-neutral-500 bg-[#F7F7F8] rounded-xl p-5">
          {lang === 'ar' ? 'لا توجد طلبات سابقة حتى الآن.' : 'No orders placed yet.'}
        </p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-neutral-200 rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-neutral-900 tabular-nums">{order.id}</p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {order.date} · {order.items.length} {lang === 'ar' ? 'منتجات' : 'items'}
                </p>
              </div>
              <span className="text-sm font-bold text-[#B54268] tabular-nums">
                {order.total.toFixed(order.total % 1 === 0 ? 0 : 1)} {UI_COPY.currency[lang]}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>

    {/* Branches */}
    <div>
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-[#B54268]" />
        <h2 className="text-lg font-bold text-neutral-900">{UI_COPY.branches[lang]}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BRANCH_LIST.map((branch) => (
          <div key={branch.id} className="bg-white border border-neutral-200 rounded-2xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-neutral-900">{branch.name[lang]}</h3>
            <p className="text-xs text-neutral-600">{branch.address[lang]}</p>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <Clock className="w-3.5 h-3.5" />
              <span>{branch.hours[lang]}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

interface MagazineViewProps {
  lang: Language;
  onExploreSkincare: () => void;
}

export const MagazineView: React.FC<MagazineViewProps> = ({ lang, onExploreSkincare }) => {
  const [zoomedImage, setZoomedImage] = useState<{ url: string; title: string } | null>(null);

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-3">
        <div className="flex items-center gap-2.5 mb-5">
          <BookOpen className="w-6 h-6 text-[#B54268]" />
          <h1 className="text-xl sm:text-2xl font-bold text-[#B54268]">{UI_COPY.magazine[lang]}</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {MAGAZINE_ARTICLES.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-2xl border border-rose-100 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() =>
                  art.imageUrl && setZoomedImage({ url: art.imageUrl, title: art.title[lang] })
                }
                className="group relative aspect-[4/3] sm:aspect-[4/4.2] bg-[#FDF2F6] p-3 flex items-center justify-center overflow-hidden cursor-pointer focus:outline-none"
                aria-label={art.title[lang]}
              >
                {art.imageUrl ? (
                  <img
                    src={art.imageUrl}
                    alt={art.title[lang]}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                ) : (
                  <ProductArt variant={art.art} className="w-28 h-28" />
                )}
              </button>
              <div className="p-4 flex flex-col flex-1 border-t border-rose-50">
                <p className="text-[11px] font-semibold text-[#B54268]">
                  {art.category[lang]} · {art.readTime[lang]}
                </p>
                <h2 className="text-sm sm:text-base font-bold text-[#331420] mt-1.5 leading-snug">
                  {art.title[lang]}
                </h2>
                <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed flex-1">
                  {art.excerpt[lang]}
                </p>
                <button
                  type="button"
                  onClick={onExploreSkincare}
                  className="mt-3.5 self-start text-xs font-bold text-[#B54268] hover:underline cursor-pointer"
                >
                  {lang === 'ar' ? 'تصفحي المنتجات المرتبطة ←' : 'Browse related skincare →'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BrandGallery posters={BRAND_POSTERS} lang={lang} />

      {zoomedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <button
            type="button"
            onClick={() => setZoomedImage(null)}
            aria-label="Close image"
            className="fixed inset-0 bg-[#1B0810]/88 backdrop-blur-sm animate-fade cursor-pointer"
          />
          <div className="relative z-10 max-w-3xl w-full max-h-[92vh] rounded-3xl overflow-hidden bg-white shadow-2xl flex flex-col animate-sheet">
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Close"
              className="absolute top-3 end-3 z-20 w-9 h-9 rounded-full bg-[#331420]/80 hover:bg-[#B54268] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#FDF2F6] flex items-center justify-center overflow-auto max-h-[82vh] p-2">
              <img
                src={zoomedImage.url}
                alt={zoomedImage.title}
                className="w-full h-auto max-h-[78vh] object-contain"
              />
            </div>
            <div className="px-5 py-3 bg-white border-t border-rose-100">
              <p className="text-xs sm:text-sm font-bold text-[#331420]">{zoomedImage.title}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const getCategoryName = (id: string, lang: Language): string =>
  CATEGORIES.find((c) => c.id === id)?.name[lang] ?? id;
