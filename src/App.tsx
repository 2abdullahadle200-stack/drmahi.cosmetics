import { useEffect, useMemo, useState } from 'react';
import {
  ACTIVE_INGREDIENTS,
  BRAND_POSTERS,
  CATEGORIES,
  INITIAL_NOTIFICATIONS,
  MINI_PROMOS,
  PRODUCTS,
  UI_COPY,
  VIDEO_REELS,
} from './data/storeData';
import {
  CartItem,
  Language,
  OrderRecord,
  Product,
  StoreNotification,
  StoreTab,
} from './types/store';
import { Header, filterProductsByQuery } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { CategoryStrip } from './components/CategoryStrip';
import {
  ActiveIngredientsGrid,
  DualPromoBanners,
  MiniPromoStrip,
  SpecialOffersBanner,
} from './components/PromoSections';
import { TabbedProductSection } from './components/TabbedProductSection';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { Footer } from './components/Footer';
import {
  CookieBar,
  GiftPromoModal,
  SideDrawer,
} from './components/Overlays';
import { ReelsShowcase } from './components/ReelsShowcase';
import { BrandGallery } from './components/BrandGallery';
import { BrandBagAnimation } from './components/BrandBagAnimation';
import { DrMahiPortfolio } from './components/DrMahiPortfolio';
import {
  CategoriesView,
  FilteredCatalogView,
  MagazineView,
  MoreView,
  getCategoryName,
} from './components/SecondaryViews';

const HERO_VIDEO_URL =
  '/assets/aistudio/WhatsApp_Video_2026-12-30_at_11.05.45_AM_1__b5dc6234.mp4';

const STORAGE_KEYS = {
  lang: 'drmahi_lang',
  cart: 'drmahi_cart',
  favs: 'drmahi_favs',
  orders: 'drmahi_orders',
  notifications: 'drmahi_notifications',
  cookie: 'drmahi_cookie',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readJson<Language>(STORAGE_KEYS.lang, 'ar')
  );
  const [activeTab, setActiveTab] = useState<StoreTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchFilter, setActiveSearchFilter] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedIngredientId, setSelectedIngredientId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => readJson(STORAGE_KEYS.cart, []));
  const [favorites, setFavorites] = useState<string[]>(() => readJson(STORAGE_KEYS.favs, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readJson(STORAGE_KEYS.orders, []));
  const [notifications, setNotifications] = useState<StoreNotification[]>(() =>
    readJson<StoreNotification[]>(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cookieChoice, setCookieChoice] = useState<string | null>(() =>
    readJson<string | null>(STORAGE_KEYS.cookie, null)
  );
  const [bagCatchEvent, setBagCatchEvent] = useState<{
    key: number;
    product: Product;
    quantity: number;
  } | null>(null);
  const [takenProductIds, setTakenProductIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favs, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (!bagCatchEvent) return;
    const t = window.setTimeout(() => setBagCatchEvent(null), 1500);
    return () => window.clearTimeout(t);
  }, [bagCatchEvent]);

  const triggerBagCatch = (productId: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setBagCatchEvent({ key: Date.now() + Math.random(), product, quantity });
    setTakenProductIds((prev) => ({ ...prev, [productId]: true }));
    window.setTimeout(() => {
      setTakenProductIds((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
    }, 2400);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const getCartQty = (productId: string) =>
    cart.find((c) => c.productId === productId)?.quantity ?? 0;

  const handleAddToCart = (productId: string, qtyToAdd = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === productId);
      if (existing) {
        return prev.map((c) =>
          c.productId === productId ? { ...c, quantity: c.quantity + qtyToAdd } : c
        );
      }
      return [...prev, { productId, quantity: qtyToAdd }];
    });
    triggerBagCatch(productId, qtyToAdd);
  };

  const handleUpdateQty = (productId: string, nextQty: number) => {
    const prevQty = getCartQty(productId);
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((c) => c.productId !== productId));
      return;
    }
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === productId);
      if (existing) {
        return prev.map((c) =>
          c.productId === productId ? { ...c, quantity: nextQty } : c
        );
      }
      return [...prev, { productId, quantity: nextQty }];
    });
    if (nextQty > prevQty) {
      triggerBagCatch(productId, nextQty - prevQty);
    }
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleNavigateTab = (tab: StoreTab) => {
    setActiveTab(tab);
    if (tab !== 'categories') {
      setSelectedCategoryId(null);
      setSelectedIngredientId(null);
      setActiveSearchFilter(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setSelectedIngredientId(null);
    setActiveSearchFilter(null);
    setActiveTab('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectIngredient = (ingredientId: string) => {
    setSelectedIngredientId(ingredientId);
    setSelectedCategoryId(null);
    setActiveSearchFilter(null);
    setActiveTab('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitSearch = (query: string) => {
    setActiveSearchFilter(query);
    setSelectedCategoryId(null);
    setSelectedIngredientId(null);
    setActiveTab('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const limitedOfferProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isLimitedOffer),
    []
  );
  const newArrivalProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isNewArrival),
    []
  );
  const saveMoreProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isSaveMore),
    []
  );
  const bestDealProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isBestDeal),
    []
  );
  const allDealsProducts = useMemo(
    () => PRODUCTS.filter((p) => Boolean(p.discountBadge)),
    []
  );
  const favoriteProducts = useMemo(
    () => PRODUCTS.filter((p) => favorites.includes(p.id)),
    [favorites]
  );

  const filteredCategoryProducts = useMemo(() => {
    if (activeSearchFilter) {
      return filterProductsByQuery(PRODUCTS, activeSearchFilter);
    }
    if (selectedCategoryId) {
      return PRODUCTS.filter((p) => p.categoryId === selectedCategoryId);
    }
    if (selectedIngredientId) {
      return PRODUCTS.filter((p) => p.ingredientId === selectedIngredientId);
    }
    return PRODUCTS;
  }, [activeSearchFilter, selectedCategoryId, selectedIngredientId]);

  const activeFilterTitle = useMemo(() => {
    if (activeSearchFilter) {
      return lang === 'ar'
        ? `نتائج البحث: "${activeSearchFilter}"`
        : `Search Results: "${activeSearchFilter}"`;
    }
    if (selectedCategoryId) return getCategoryName(selectedCategoryId, lang);
    if (selectedIngredientId) {
      const ing = ACTIVE_INGREDIENTS.find((i) => i.id === selectedIngredientId);
      return ing ? ing.name[lang] : UI_COPY.shopByIngredient[lang];
    }
    return '';
  }, [activeSearchFilter, selectedCategoryId, selectedIngredientId, lang]);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FFFBFC] text-[#2D141F] flex flex-col">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSubmitSearch={handleSubmitSearch}
        products={PRODUCTS}
        onSelectProduct={setSelectedProduct}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
        activeTab={activeTab}
        onNavigateTab={handleNavigateTab}
        notifications={notifications}
        onMarkAllNotificationsRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <HeroCarousel
              lang={lang}
              videoUrl={HERO_VIDEO_URL}
              onExploreOffers={() => handleNavigateTab('deals')}
            />

            <CategoryStrip
              categories={CATEGORIES}
              lang={lang}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={handleSelectCategory}
              onViewAll={() => handleNavigateTab('categories')}
            />

            <SpecialOffersBanner
              lang={lang}
              onExplore={() => handleNavigateTab('deals')}
              onOpenGiftOffer={() => setGiftModalOpen(true)}
            />

            <MiniPromoStrip
              promos={MINI_PROMOS}
              lang={lang}
              onSelectPromo={handleSelectCategory}
            />

            <ReelsShowcase reels={VIDEO_REELS} lang={lang} />

            <TabbedProductSection
              title={UI_COPY.limitedOffers[lang]}
              products={limitedOfferProducts}
              lang={lang}
              favorites={favorites}
              takenProductIds={takenProductIds}
              getCartQty={getCartQty}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onUpdateQty={handleUpdateQty}
              onSelectProduct={setSelectedProduct}
              onViewAll={() => handleNavigateTab('deals')}
            />

            <DualPromoBanners lang={lang} onSelectCategory={handleSelectCategory} />

            <ActiveIngredientsGrid
              ingredients={ACTIVE_INGREDIENTS}
              lang={lang}
              selectedIngredientId={selectedIngredientId}
              onSelectIngredient={handleSelectIngredient}
            />

            <TabbedProductSection
              title={UI_COPY.newArrivals[lang]}
              products={newArrivalProducts}
              lang={lang}
              favorites={favorites}
              takenProductIds={takenProductIds}
              getCartQty={getCartQty}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onUpdateQty={handleUpdateQty}
              onSelectProduct={setSelectedProduct}
              onViewAll={() => handleNavigateTab('categories')}
            />

            <TabbedProductSection
              title={UI_COPY.saveMore[lang]}
              products={saveMoreProducts}
              lang={lang}
              favorites={favorites}
              takenProductIds={takenProductIds}
              getCartQty={getCartQty}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onUpdateQty={handleUpdateQty}
              onSelectProduct={setSelectedProduct}
              onViewAll={() => handleNavigateTab('deals')}
            />

            <TabbedProductSection
              title={UI_COPY.bestDeals[lang]}
              products={bestDealProducts}
              lang={lang}
              favorites={favorites}
              takenProductIds={takenProductIds}
              getCartQty={getCartQty}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onUpdateQty={handleUpdateQty}
              onSelectProduct={setSelectedProduct}
              onViewAll={() => handleNavigateTab('deals')}
            />

            <BrandGallery posters={BRAND_POSTERS} lang={lang} />
          </>
        )}

        {activeTab === 'categories' &&
          (activeSearchFilter || selectedCategoryId || selectedIngredientId ? (
            <FilteredCatalogView
              title={activeFilterTitle}
              products={filteredCategoryProducts}
              lang={lang}
              favorites={favorites}
              takenProductIds={takenProductIds}
              getCartQty={getCartQty}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(id) => handleAddToCart(id, 1)}
              onUpdateQty={handleUpdateQty}
              onSelectProduct={setSelectedProduct}
              onClearFilter={() => {
                setActiveSearchFilter(null);
                setSelectedCategoryId(null);
                setSelectedIngredientId(null);
                setSearchQuery('');
              }}
            />
          ) : (
            <CategoriesView
              categories={CATEGORIES}
              lang={lang}
              onSelectCategory={handleSelectCategory}
            />
          ))}

        {activeTab === 'deals' && (
          <FilteredCatalogView
            title={UI_COPY.specialOffersTitle[lang]}
            products={allDealsProducts}
            lang={lang}
            favorites={favorites}
            takenProductIds={takenProductIds}
            getCartQty={getCartQty}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onUpdateQty={handleUpdateQty}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activeTab === 'more' && (
          <MoreView
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
            favorites={favoriteProducts}
            orders={orders}
            getCartQty={getCartQty}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onUpdateQty={handleUpdateQty}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activeTab === 'magazine' && (
          <MagazineView
            lang={lang}
            onExploreSkincare={() => handleSelectCategory('skincare')}
          />
        )}

        {activeTab === 'portfolio' && (
          <DrMahiPortfolio
            lang={lang}
            onBackToShop={() => handleNavigateTab('home')}
            onOpenGuides={() => handleNavigateTab('magazine')}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigateTab={handleNavigateTab}
        onSelectCategory={handleSelectCategory}
      />

      <CookieBar
        visible={!cookieChoice}
        lang={lang}
        onChoice={(choice) => {
          setCookieChoice(choice);
          localStorage.setItem(STORAGE_KEYS.cookie, JSON.stringify(choice));
        }}
      />

      <SideDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onSelectCategory={handleSelectCategory}
        onNavigateTab={handleNavigateTab}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        items={cart}
        products={PRODUCTS}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
        onRestoreCartItems={(restored) => setCart(restored)}
        onBrowseOffers={() => handleNavigateTab('deals')}
        onOrderPlaced={(order) => {
          setOrders((prev) => [order, ...prev]);
          const orderNum = order.id.replace('ORD-', '');
          const totalPieces = order.items.reduce((sum, entry) => sum + entry.quantity, 0);
          const totalFormatted = order.total.toFixed(order.total % 1 === 0 ? 0 : 1);
          const newNotification: StoreNotification = {
            id: `notif-${order.id}-${Date.now()}`,
            title: {
              ar: `تم تسجيل الطلب #${orderNum} بنجاح`,
              en: `Order #${orderNum} Completed`,
            },
            body: {
              ar: `تمت عملية الشراء باسم ${order.customerName} (${totalPieces} قطعة — ${totalFormatted} ج.م) وجاهزة للإرسال عبر واتساب.`,
              en: `Purchase completed by ${order.customerName} (${totalPieces} pcs — ${totalFormatted} EGP), ready for WhatsApp.`,
            },
            time: { ar: 'الآن', en: 'Just now' },
            read: false,
          };
          setNotifications((prev) => [newNotification, ...prev]);
        }}
        onOrderUpdated={(updated) =>
          setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)))
        }
      />

      <ProductModal
        product={selectedProduct}
        lang={lang}
        isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleFavorite={handleToggleFavorite}
        onAddMultipleToCart={handleAddToCart}
      />

      <GiftPromoModal
        open={giftModalOpen}
        lang={lang}
        onClose={() => setGiftModalOpen(false)}
        onExploreDeals={() => handleNavigateTab('deals')}
      />

      {/* Animated Dr. Mahi Cosmetics Shopping Bag catching added products */}
      <BrandBagAnimation
        catchEvent={bagCatchEvent}
        lang={lang}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  );
}
