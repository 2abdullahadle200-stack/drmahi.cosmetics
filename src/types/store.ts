export type Language = 'en' | 'ar';

export type StoreTab = 'home' | 'categories' | 'deals' | 'cart' | 'more' | 'magazine' | 'portfolio';

export type ArtVariant =
  | 'medications'
  | 'vitamins'
  | 'laboratory'
  | 'skincare'
  | 'haircare'
  | 'babycare'
  | 'personalcare'
  | 'devices'
  | 'sunscreen'
  | 'tinted_spf'
  | 'acne_gel'
  | 'deodorant'
  | 'razor'
  | 'body_splash'
  | 'baby_bath'
  | 'baby_oil'
  | 'after_sun'
  | 'vitamin_c_serum'
  | 'anti_septic_wash'
  | 'nail_care'
  | 'moisturizer_pump'
  | 'retinol_cream'
  | 'omega_bottle'
  | 'hydrating_cleanser';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface Category {
  id: string;
  name: BilingualText;
  imageUrl?: string;
  art: ArtVariant;
  itemCount: number;
}

export interface ActiveIngredient {
  id: string;
  name: BilingualText;
  capsuleTone: 'gold' | 'amber' | 'rose' | 'sage';
  subtitle: BilingualText;
}

export interface HeroSlide {
  id: string;
  theme: 'emerald' | 'cream' | 'clinical' | 'lavender';
  eyebrow: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  priceHighlight?: BilingualText;
  cta: BilingualText;
  imageUrl?: string;
  targetCategory?: string;
  targetFilter?: 'deals' | 'all' | 'skincare' | 'babycare' | 'devices';
}

export interface MiniPromoCard {
  id: string;
  badge: BilingualText;
  sublabel: BilingualText;
  title: BilingualText;
  accentColor: string;
  imageUrl?: string;
  artPrimary: ArtVariant;
  artSecondary: ArtVariant;
  targetCategory: string;
}

export interface Product {
  id: string;
  sku: string;
  brand: string;
  name: BilingualText;
  description: BilingualText;
  usage: BilingualText;
  categoryId: string;
  ingredientId?: string;
  price: number;
  originalPrice?: number;
  discountBadge?: BilingualText;
  isTopSeller?: boolean;
  isNewArrival?: boolean;
  isLimitedOffer?: boolean;
  isSaveMore?: boolean;
  isBestDeal?: boolean;
  rating: number;
  reviewCount: number;
  sizeLabel: string;
  stock: number;
  imageUrl?: string;
  gallery?: string[];
  art: ArtVariant;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  fulfillmentType?: 'delivery' | 'pickup';
  city: string;
  address: string;
  promoCode?: string;
  items: { product: Product; quantity: number }[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
}

export interface StoreNotification {
  id: string;
  title: BilingualText;
  body: BilingualText;
  time: BilingualText;
  read: boolean;
}

export interface ArticleItem {
  id: string;
  category: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  readTime: BilingualText;
  imageUrl?: string;
  art: ArtVariant;
}

export interface BrandPoster {
  id: string;
  tag: BilingualText;
  title: BilingualText;
  imageUrl: string;
  category: 'routine' | 'story' | 'offer';
}

export interface VideoReel {
  id: string;
  platform: 'instagram' | 'facebook';
  title: BilingualText;
  caption: BilingualText;
  duration: string;
  coverUrl: string;
  videoUrl?: string;
  externalUrl: string;
}
