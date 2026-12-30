import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  Bell,
  Menu,
  Search,
  ShoppingCart,
  X,
  Globe,
  CheckCheck,
  Sparkles,
} from 'lucide-react';
import { ACTIVE_INGREDIENTS, BRAND_CONFIG, CATEGORIES, UI_COPY } from '../data/storeData';
import { Language, Product, StoreNotification, StoreTab } from '../types/store';
import { PharmacyCrest, ProductArt } from './PharmacyArt';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSubmitSearch: (q: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  activeTab: StoreTab;
  onNavigateTab: (tab: StoreTab) => void;
  notifications: StoreNotification[];
  onMarkAllNotificationsRead: () => void;
}

const normalizeSearch = (value: string) =>
  value
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();

export function filterProductsByQuery(products: Product[], query: string): Product[] {
  const normalized = normalizeSearch(query);
  if (!normalized) return [];
  const tokens = normalized.split(' ').filter(Boolean);

  const buildHaystack = (p: Product) => {
    const cat = CATEGORIES.find((c) => c.id === p.categoryId);
    const ing = ACTIVE_INGREDIENTS.find((i) => i.id === p.ingredientId);
    return normalizeSearch(
      [
        p.name.ar,
        p.name.en,
        p.brand,
        p.description.ar,
        p.description.en,
        p.sizeLabel,
        p.categoryId,
        cat?.name.ar ?? '',
        cat?.name.en ?? '',
        p.ingredientId ?? '',
        ing?.name.ar ?? '',
        ing?.name.en ?? '',
      ].join(' ')
    );
  };

  const indexed = products.map((product) => ({ product, haystack: buildHaystack(product) }));
  const exactAllTokens = indexed
    .filter(({ haystack }) => tokens.every((tok) => haystack.includes(tok)))
    .map(({ product }) => product);

  if (exactAllTokens.length > 0 || tokens.length === 1) {
    return exactAllTokens;
  }

  return indexed
    .filter(({ haystack }) => tokens.some((tok) => haystack.includes(tok)))
    .map(({ product }) => product);
}

const QUICK_SEARCH_CHIPS = [
  { ar: 'SHEGLAM', en: 'SHEGLAM' },
  { ar: 'KIKO', en: 'KIKO' },
  { ar: 'Bioderma', en: 'Bioderma' },
  { ar: 'SKIN1004', en: 'SKIN1004' },
  { ar: 'Medicube', en: 'Medicube' },
  { ar: 'Huda Beauty', en: 'Huda Beauty' },
  { ar: 'غسول', en: 'Cleanser' },
  { ar: 'سيروم', en: 'Serum' },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  products,
  onSelectProduct,
  cartCount,
  onOpenCart,
  onOpenMenu,
  activeTab,
  onNavigateTab,
  notifications,
  onMarkAllNotificationsRead,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchResults = useMemo(
    () => filterProductsByQuery(products, searchQuery),
    [products, searchQuery]
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchFocused(false);
    onSubmitSearch(searchQuery.trim());
  };

  const tickerItems =
    lang === 'ar'
      ? [
          'سيل حتى 50% لفترة محدودة — عروض افتتاحية مؤقتة',
          'منتجات تجميل وعناية بالبشرة أصلية 100%',
          'شحن سريع لجميع محافظات مصر',
          'SHEGLAM • KIKO Milano • Huda Beauty • SKIN1004 • Medicube',
        ]
      : [
          'SALE UP TO 50% OFF — Limited-Time Opening Offers',
          '100% Authentic Cosmetics & Korean Skincare',
          'Express Nationwide Delivery Across Egypt',
          'SHEGLAM • KIKO Milano • Huda Beauty • SKIN1004 • Medicube',
        ];

  return (
    <>
      {/* Sleek Animated Promo Marquee Ticker */}
      <div
        className="marquee-wrap relative w-full overflow-hidden bg-gradient-to-r from-[#8F2D4E] via-[#B54268] to-[#8F2D4E] text-white h-8 sm:h-9 flex items-center select-none"
        role="region"
        aria-label={lang === 'ar' ? 'شريط العروض' : 'Promotions ticker'}
      >
        <div className={lang === 'ar' ? 'animate-marquee-rtl items-center' : 'animate-marquee-ltr items-center'}>
          {[...tickerItems, ...tickerItems].map((text, idx) => (
            <span
              key={`tick-${idx}`}
              className="inline-flex items-center gap-2 px-6 text-[11px] sm:text-xs font-semibold tracking-wide whitespace-nowrap text-[#FFF8FA]"
            >
              <Sparkles className="w-3 h-3 text-[#FAD2DF] shrink-0" />
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Compact Sticky Main Header with Dedicated Full-Width Search Row */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-[0_2px_12px_rgba(51,20,32,0.05)]">
        {/* Top Brand + Nav + Action Icons Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-13 sm:h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* Menu + Circular Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label={lang === 'ar' ? 'القائمة' : 'Open menu'}
              className="w-9 h-9 flex items-center justify-center rounded-full text-[#331420] hover:bg-[#FDF2F6] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('portfolio')}
              className="flex items-center gap-2 shrink-0 cursor-pointer group"
              aria-label={lang === 'ar' ? 'بورتفوليو د. ماهي' : 'Dr. Mahi Portfolio'}
              title={lang === 'ar' ? 'تعرفي على د. ماهي' : 'About Dr. Mahi'}
            >
              <PharmacyCrest className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-150 group-hover:scale-105" />
              <span className="text-sm font-bold tracking-tight text-[#331420] group-hover:text-[#B54268] transition-colors whitespace-nowrap">
                {BRAND_CONFIG.shortName[lang]}
              </span>
            </button>
          </div>

          {/* Desktop Single-line Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#4A2B38] shrink-0">
            {(
              [
                { id: 'home', label: UI_COPY.home[lang] },
                { id: 'categories', label: UI_COPY.categories[lang] },
                { id: 'deals', label: UI_COPY.deals[lang] },
                { id: 'magazine', label: UI_COPY.magazine[lang] },
              ] as const
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigateTab(link.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  activeTab === link.id
                    ? 'border-[#B54268] text-[#B54268]'
                    : 'border-transparent hover:text-[#B54268]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Actions: AR/EN Toggle + Bell + Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 h-8 sm:h-9 px-2.5 rounded-full border border-rose-200 bg-[#FDF2F6] text-[#8F2D4E] hover:bg-[#FAE0E8] text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Switch language"
              title={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'en' ? 'ع' : 'EN'}</span>
            </button>

            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label={UI_COPY.notifications[lang]}
                className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#B54268] hover:bg-[#FDF2F6] transition-colors cursor-pointer"
              >
                <Bell className="w-4.5 h-4.5 fill-[#B54268]/15" />
                <span
                  className={`absolute top-1 end-1 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] font-bold flex items-center justify-center tabular-nums transition-colors ${
                    unreadCount > 0
                      ? 'bg-[#B54268] text-white'
                      : 'bg-rose-100 text-[#8F2D4E]'
                  }`}
                >
                  {unreadCount}
                </span>
              </button>

              {notifOpen && (
                <div className="absolute end-0 top-11 w-72 sm:w-80 max-w-[90vw] bg-white rounded-2xl shadow-xl border border-rose-100 overflow-hidden z-50 animate-fade">
                  <div className="px-4 py-3 border-b border-neutral-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#331420]">
                      {UI_COPY.notifications[lang]}
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={onMarkAllNotificationsRead}
                        className="flex items-center gap-1 text-xs font-medium text-[#B54268] hover:underline cursor-pointer"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>{UI_COPY.markAllRead[lang]}</span>
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-neutral-100 max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="py-7 px-4 text-center space-y-1.5">
                        <Bell className="w-6 h-6 mx-auto text-rose-200" />
                        <p className="text-xs font-semibold text-[#5A3946]">
                          {lang === 'ar'
                            ? 'لا توجد مشتريات أو إشعارات حتى الآن'
                            : 'No purchases yet'}
                        </p>
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3.5 ${n.read ? 'bg-white' : 'bg-[#FDF2F6]/60'}`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-xs font-bold text-[#331420]">{n.title[lang]}</p>
                            <span className="text-[10px] text-neutral-500 shrink-0">
                              {n.time[lang]}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                            {n.body[lang]}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={UI_COPY.yourCart[lang]}
              className="relative flex items-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full bg-[#B54268] text-white text-xs font-semibold hover:bg-[#8F2D4E] transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline whitespace-nowrap">{UI_COPY.cart[lang]}</span>
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-white text-[#B54268] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Dedicated Full-Width Search Row — spacious, crisp placeholder on mobile & desktop */}
        <div className="border-t border-rose-50/90 bg-white/95">
          <div ref={searchBoxRef} className="relative max-w-7xl mx-auto px-3 sm:px-5 py-2">
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center w-full bg-[#F8F1F4] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#B54268]/25 border border-rose-100 focus-within:border-[#B54268]/45 rounded-full h-10 sm:h-11 px-3.5 sm:px-4 transition-all"
            >
              <Search className="w-4 h-4 text-[#9B6378] shrink-0 me-2.5" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={lang === 'ar' ? 'بحث' : 'Search'}
                className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-[#331420] placeholder:text-[#8F6877] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="p-1 text-neutral-400 hover:text-[#B54268] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              {searchQuery.trim() && (
                <button
                  type="submit"
                  className="ms-1.5 px-3 py-1 rounded-full bg-[#B54268] hover:bg-[#8F2D4E] text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer"
                >
                  {lang === 'ar' ? 'بحث' : 'Search'}
                </button>
              )}
            </form>

            {/* Quick-Search Suggestions when Focused with Empty Input */}
            {searchFocused && !searchQuery.trim() && (
              <div className="absolute top-[calc(100%-2px)] start-3 end-3 sm:start-5 sm:end-5 bg-white rounded-2xl shadow-xl border border-rose-100 p-3.5 z-50 animate-fade">
                <p className="text-[11px] font-semibold text-[#8F6877] mb-2">
                  {lang === 'ar' ? 'كلمات بحث شائعة' : 'Popular searches'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SEARCH_CHIPS.map((chip) => (
                    <button
                      key={chip.en}
                      type="button"
                      onClick={() => {
                        const val = chip[lang];
                        onSearchChange(val);
                        setSearchFocused(true);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#FDF2F6] hover:bg-[#FAE0E8] text-[#8F2D4E] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {chip[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Instant Multi-Result Dropdown — shows ALL matching products */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-[calc(100%-2px)] start-3 end-3 sm:start-5 sm:end-5 bg-white rounded-2xl shadow-2xl border border-rose-100 overflow-hidden z-50 animate-fade">
                <div className="px-4 py-2.5 bg-[#FDF7F9] border-b border-rose-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs font-bold text-[#8F2D4E] tabular-nums">
                    {searchResults.length > 0
                      ? lang === 'ar'
                        ? `تم العثور على ${searchResults.length} منتج`
                        : `${searchResults.length} matching products`
                      : UI_COPY.noResults[lang]}
                  </span>
                  {searchResults.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onSubmitSearch(searchQuery.trim());
                      }}
                      className="text-[11px] sm:text-xs font-bold text-[#B54268] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'ar' ? 'عرض الكل في الصفحة ←' : 'View all on page →'}
                    </button>
                  )}
                </div>

                {searchResults.length === 0 ? (
                  <div className="p-4 text-center space-y-2.5">
                    <p className="text-xs text-neutral-500">
                      {lang === 'ar'
                        ? 'جربي البحث باسم البراند أو نوع المنتج:'
                        : 'Try searching by brand or product type:'}
                    </p>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {QUICK_SEARCH_CHIPS.slice(0, 5).map((chip) => (
                        <button
                          key={chip.en}
                          type="button"
                          onClick={() => onSearchChange(chip[lang])}
                          className="px-2.5 py-1 rounded-full bg-[#FDF2F6] text-[#8F2D4E] text-[11px] font-semibold hover:bg-[#FAE0E8] cursor-pointer"
                        >
                          {chip[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <ul className="divide-y divide-neutral-100 max-h-[60vh] overflow-y-auto">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(item);
                            setSearchFocused(false);
                          }}
                          className="w-full flex items-center gap-3 p-3 text-start hover:bg-[#FDF2F6] transition-colors cursor-pointer"
                        >
                          <div className="w-12 h-12 rounded-xl bg-white border border-rose-100 overflow-hidden shrink-0">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name[lang]}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-center"
                              />
                            ) : (
                              <ProductArt variant={item.art} className="w-full h-full" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm font-semibold text-[#331420] truncate">
                              {item.name[lang]}
                            </p>
                            <p className="text-[11px] text-[#7B4F60] truncate">
                              {item.brand} · {item.sizeLabel}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#B54268] tabular-nums whitespace-nowrap shrink-0">
                            {item.price.toFixed(item.price % 1 === 0 ? 0 : 1)} {UI_COPY.currency[lang]}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Clean Single-Line Mobile Top Navigation */}
        <nav
          aria-label="Primary sections"
          className="lg:hidden border-t border-rose-100/80 bg-white"
        >
          <div className="w-full px-2 h-9 grid grid-cols-5 items-center">
            {(
              [
                { id: 'home', label: UI_COPY.home[lang] },
                { id: 'categories', label: UI_COPY.categories[lang] },
                { id: 'deals', label: UI_COPY.deals[lang] },
                { id: 'magazine', label: UI_COPY.magazine[lang] },
                { id: 'more', label: UI_COPY.more[lang] },
              ] as const
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigateTab(link.id)}
                className={`h-full px-1 text-[11px] font-bold whitespace-nowrap flex items-center justify-center transition-colors cursor-pointer border-b-2 ${
                  activeTab === link.id
                    ? 'border-[#B54268] text-[#B54268]'
                    : 'border-transparent text-[#5A3946] hover:text-[#B54268]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
};
