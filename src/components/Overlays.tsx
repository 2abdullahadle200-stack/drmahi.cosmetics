import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  Phone,
  MapPin,
  FileText,
  ChevronRight,
  Globe,
  Heart,
  Package,
  Gift,
} from 'lucide-react';
import { BRAND_CONFIG, CATEGORIES, UI_COPY } from '../data/storeData';
import { Language, StoreTab } from '../types/store';
import { PharmacyCrest } from './PharmacyArt';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  onToggleLang: () => void;
  onSelectCategory: (categoryId: string) => void;
  onNavigateTab: (tab: StoreTab) => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  open,
  onClose,
  lang,
  onToggleLang,
  onSelectCategory,
  onNavigateTab,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close navigation menu"
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] animate-fade cursor-pointer"
      />
      <aside className="relative z-10 w-[82vw] max-w-xs bg-white h-full shadow-2xl flex flex-col animate-fade">
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onNavigateTab('portfolio');
              onClose();
            }}
            className="flex items-center gap-2.5 text-start cursor-pointer group"
          >
            <PharmacyCrest className="w-9 h-9 transition-transform group-hover:scale-105" />
            <div>
              <p className="text-sm font-bold text-neutral-900 group-hover:text-[#B54268] transition-colors">
                {BRAND_CONFIG.name[lang]}
              </p>
              <p className="text-[11px] text-neutral-500">{BRAND_CONFIG.instagramHandle}</p>
            </div>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.close[lang]}
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-3">
          <p className="px-4 py-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
            {UI_COPY.categories[lang]}
          </p>
          <ul className="divide-y divide-neutral-100">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onClose();
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between text-start text-sm font-medium text-neutral-800 hover:bg-[#FDF2F6] hover:text-[#B54268] transition-colors cursor-pointer"
                >
                  <span>{cat.name[lang]}</span>
                  <ChevronRight className={`w-4 h-4 text-neutral-400 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-3 border-t border-neutral-200 px-2 space-y-1">
            {[
              { id: 'portfolio' as StoreTab, icon: MapPin, label: lang === 'ar' ? 'عن د. ماهي' : 'About Dr. Mahi' },
              { id: 'deals' as StoreTab, icon: Gift, label: UI_COPY.deals[lang] },
              { id: 'magazine' as StoreTab, icon: FileText, label: UI_COPY.magazine[lang] },
              { id: 'more' as StoreTab, icon: Heart, label: UI_COPY.favorites[lang] },
              { id: 'more' as StoreTab, icon: Package, label: UI_COPY.orders[lang] },
            ].map((entry, i) => (
              <button
                key={`${entry.id}-${i}`}
                type="button"
                onClick={() => {
                  onNavigateTab(entry.id);
                  onClose();
                }}
                className="w-full px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm font-medium text-neutral-700 hover:bg-neutral-100 cursor-pointer"
              >
                <entry.icon className="w-4 h-4 text-[#B54268]" />
                <span>{entry.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={onToggleLang}
            className="w-full h-10 rounded-full border border-neutral-300 flex items-center justify-center gap-2 text-xs font-bold text-neutral-800 hover:border-[#B54268] hover:text-[#B54268] transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>{lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

interface SupportWidgetProps {
  lang: Language;
  onNavigateBranches: () => void;
}

export const SupportWidget: React.FC<SupportWidgetProps> = ({ lang, onNavigateBranches }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 lg:bottom-6 end-4 z-40">
      {open && (
        <div className="mb-3 w-72 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-sheet">
          <div className="bg-[#0084FF] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">{UI_COPY.pharmacistSupport[lang]}</p>
              <p className="text-[11px] text-blue-100">
                {lang === 'ar' ? 'اختر وسيلة التواصل المناسبة' : 'Choose how we can help you'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
              aria-label={UI_COPY.close[lang]}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 space-y-2 text-xs">
            <a
              href={`tel:${BRAND_CONFIG.hotline}`}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-neutral-50 hover:bg-blue-50 text-neutral-800 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0084FF]" />
              <div>
                <p className="font-bold">
                  {lang === 'ar' ? `اتصال سريع ${BRAND_CONFIG.hotline}` : `Call Hotline ${BRAND_CONFIG.hotline}`}
                </p>
                <p className="text-[11px] text-neutral-500">
                  {lang === 'ar' ? 'خدمة عملاء وصيادلة 24/7' : '24/7 pharmacist assistance'}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigateBranches();
              }}
              className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-neutral-50 hover:bg-blue-50 text-neutral-800 text-start transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#0084FF]" />
              <div>
                <p className="font-bold">{UI_COPY.branches[lang]}</p>
                <p className="text-[11px] text-neutral-500">
                  {lang === 'ar' ? 'مواعيد العمل والعناوين' : 'Hours & nearby locations'}
                </p>
              </div>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={UI_COPY.pharmacistSupport[lang]}
        className="w-13 h-13 rounded-full bg-[#0084FF] hover:bg-[#0073E6] text-white shadow-[0_8px_24px_rgba(0,132,255,0.4)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6 fill-white" />}
      </button>
    </div>
  );
};

interface CookieBarProps {
  visible: boolean;
  lang: Language;
  onChoice: (choice: 'accepted' | 'declined') => void;
}

export const CookieBar: React.FC<CookieBarProps> = ({ visible, lang, onChoice }) => {
  if (!visible) return null;

  return (
    <div className="fixed bottom-3 start-3 end-3 lg:start-6 lg:end-auto lg:max-w-md z-30 bg-white/96 backdrop-blur-md border border-rose-200/80 shadow-lg rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2.5 animate-sheet">
      <p className="text-[11px] text-neutral-700 leading-snug">
        {UI_COPY.cookieMessage[lang]}{' '}
        <button
          type="button"
          onClick={() => onChoice('accepted')}
          className="text-[#B54268] underline font-medium cursor-pointer"
        >
          {UI_COPY.cookiePolicy[lang]}
        </button>
      </p>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onChoice('declined')}
          className="px-3 py-1 rounded-full border border-[#B54268] text-[#B54268] text-[11px] font-semibold hover:bg-[#FDF2F6] transition-colors cursor-pointer whitespace-nowrap"
        >
          {UI_COPY.decline[lang]}
        </button>
        <button
          type="button"
          onClick={() => onChoice('accepted')}
          className="px-3 py-1 rounded-full bg-[#B54268] text-white text-[11px] font-semibold hover:bg-[#8F2D4E] transition-colors cursor-pointer whitespace-nowrap"
        >
          {UI_COPY.accept[lang]}
        </button>
      </div>
    </div>
  );
};

interface GiftPromoModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onExploreDeals: () => void;
}

export const GiftPromoModal: React.FC<GiftPromoModalProps> = ({
  open,
  lang,
  onClose,
  onExploreDeals,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={onClose}
        aria-label={UI_COPY.close[lang]}
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] animate-fade cursor-pointer"
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-sheet bg-gradient-to-b from-[#FFF6E5] via-[#F9E3CC] to-[#ECC9AA] border border-white/60">
        {/* Clean Non-Overlapping Top Header Row */}
        <div className="flex items-center justify-between gap-3 px-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.close[lang]}
            className="w-9 h-9 rounded-full bg-[#B92832] hover:bg-[#8F2D4E] text-white flex items-center justify-center shadow-md cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#8F2D4E] text-white text-[11px] font-bold shadow-sm border border-amber-200/40 whitespace-nowrap">
            <span>{lang === 'ar' ? 'خصم حتى 50% على هذه المجموعة' : 'Up to 50% Off This Collection'}</span>
          </span>
        </div>

        <div className="px-5 pt-4 pb-6 text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-[#8F2D4E]">
            {lang === 'ar' ? 'بوكسات د. ماهي المختارة' : 'DR. MAHI BEAUTY BOX'}
          </p>
          <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-[#331420] mt-1 leading-snug">
            {lang === 'ar' ? 'أقوى مجموعات العناية والميك أب' : 'Curated Skincare & Makeup Sets'}
          </h3>

          {/* Real Product Gift Box Arrangement */}
          <div className="relative mt-5 grid grid-cols-4 gap-2 items-end justify-center px-0.5">
            {[
              '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.08_PM_4752852e.jpeg',
              '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.06_PM_5ce1504c.jpeg',
              '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.04_PM_1__755d52d3.jpeg',
              '/assets/aistudio/WhatsApp_Image_2026-12-30_at_1.32.05_PM_1__6ce1235d.jpeg',
            ].map((url, idx) => (
              <div
                key={`gift-img-${idx}`}
                className="aspect-[3/4] rounded-xl bg-white p-1.5 shadow-md border border-rose-100 flex items-center justify-center"
              >
                <img src={url} alt="" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>

          <div className="h-3 w-[94%] mx-auto bg-gradient-to-r from-[#681C39] via-[#B54268] to-[#681C39] rounded-b-xl shadow-md mt-2.5" />

          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreDeals();
            }}
            className="mt-5 px-8 py-2.5 rounded-full bg-[#8F2D4E] hover:bg-[#B54268] text-white text-xs sm:text-sm font-bold tracking-wide shadow-md transition-colors cursor-pointer"
          >
            {UI_COPY.shopNow[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};
