import React from 'react';
import { Phone, Mail, Store, ShieldCheck, Truck, Instagram, Facebook } from 'lucide-react';
import { BRAND_CONFIG, UI_COPY } from '../data/storeData';
import { Language, StoreTab } from '../types/store';
import { PharmacyCrest } from './PharmacyArt';

interface FooterProps {
  lang: Language;
  onNavigateTab: (tab: StoreTab) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigateTab,
  onSelectCategory,
}) => (
  <footer className="bg-[#F7F7F8] border-t border-neutral-200 mt-10">
    {/* Trust Strip */}
    <div className="border-b border-neutral-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-start">
        <div className="flex items-center justify-center sm:justify-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-900">
              {lang === 'ar' ? 'توصيل سريع لجميع المحافظات' : 'Nationwide Express Shipping'}
            </p>
            <p className="text-[11px] text-neutral-500">
              {lang === 'ar' ? 'من المنصورة لكل أنحاء مصر' : 'From Mansoura to all of Egypt'}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-900">
              {lang === 'ar' ? 'منتجات أصلية 100%' : '100% Authentic Products'}
            </p>
            <p className="text-[11px] text-neutral-500">
              {lang === 'ar' ? 'مستحضرات تجميل وعناية بالبشرة مضمونة' : 'Original imported cosmetics & skincare'}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center shrink-0">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-900">
              {lang === 'ar' ? 'استلام من الفرع وتحضير مسبق' : 'Branch Pickup & Order Prep'}
            </p>
            <p className="text-[11px] text-neutral-500">
              {lang === 'ar' ? 'نحضر طلبك قبل وصولك للاستلام من الفرع' : 'Prepared ahead for easy branch pickup'}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <button
          type="button"
          onClick={() => onNavigateTab('portfolio')}
          className="flex items-center gap-2.5 text-start group cursor-pointer"
        >
          <PharmacyCrest className="w-10 h-10 transition-transform group-hover:scale-105" />
          <div>
            <p className="text-sm font-bold text-neutral-900 group-hover:text-[#B54268] transition-colors">
              {BRAND_CONFIG.name[lang]}
            </p>
            <p className="text-[11px] text-neutral-500">{BRAND_CONFIG.tagline[lang]}</p>
          </div>
        </button>
        <p className="text-xs text-neutral-600 mt-4 leading-relaxed">
          {lang === 'ar'
            ? 'وجهتك الموثوقة لأدوات التجميل ومنتجات العناية بالبشرة الأصلية والكورية — SHEGLAM، KIKO Milano، Huda Beauty، SKIN1004 وMedicube.'
            : 'Your destination for 100% authentic cosmetics & Korean skincare — SHEGLAM, KIKO Milano, Huda Beauty, SKIN1004 & Medicube.'}
        </p>
      </div>

      <div>
        <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-3">
          {UI_COPY.categories[lang]}
        </h3>
        <ul className="space-y-2 text-xs text-neutral-600">
          {[
            { id: 'makeup', label: lang === 'ar' ? 'الميك أب' : 'Makeup' },
            { id: 'skincare', label: lang === 'ar' ? 'العناية بالبشرة' : 'Skin Care' },
            { id: 'korean', label: lang === 'ar' ? 'العناية الكورية' : 'Korean Skincare' },
            { id: 'lips-eyes', label: lang === 'ar' ? 'الشفاه والماسكارا' : 'Lips & Mascara' },
          ].map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelectCategory(c.id)}
                className="hover:text-[#B54268] transition-colors cursor-pointer"
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-3">
          {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
        </h3>
        <ul className="space-y-2 text-xs text-neutral-600">
          <li>
            <button type="button" onClick={() => onNavigateTab('home')} className="hover:text-[#B54268] cursor-pointer">
              {UI_COPY.home[lang]}
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onNavigateTab('deals')} className="hover:text-[#B54268] cursor-pointer">
              {UI_COPY.deals[lang]}
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onNavigateTab('magazine')} className="hover:text-[#B54268] cursor-pointer">
              {UI_COPY.magazine[lang]}
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onNavigateTab('portfolio')} className="hover:text-[#B54268] cursor-pointer">
              {lang === 'ar' ? 'عن د. ماهي' : 'About Dr. Mahi'}
            </button>
          </li>
          <li>
            <button type="button" onClick={() => onNavigateTab('more')} className="hover:text-[#B54268] cursor-pointer">
              {UI_COPY.branches[lang]}
            </button>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-3">
          {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
        </h3>
        <ul className="space-y-2.5 text-xs text-neutral-600">
          <li>
            <a
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={lang === 'ar' ? 'واتساب' : 'WhatsApp'}
              className="inline-flex items-center gap-2 hover:text-[#25D366] transition-colors font-semibold"
            >
              <span className="w-6 h-6 rounded-full bg-[#25D366] text-white inline-flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </span>
              <span>{lang === 'ar' ? 'تواصلي معنا واتساب' : 'Chat on WhatsApp'}</span>
            </a>
          </li>
          <li>
            <a
              href={`tel:${BRAND_CONFIG.secondaryPhone}`}
              className="inline-flex items-center gap-2 hover:text-[#B54268] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#B54268]" />
              <span>{BRAND_CONFIG.secondaryPhone}</span>
            </a>
          </li>
          <li>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#B54268] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#B54268]" />
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </a>
          </li>
          <li>
            <a
              href={BRAND_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#B54268] transition-colors"
            >
              <Facebook className="w-3.5 h-3.5 text-[#B54268]" />
              <span>{lang === 'ar' ? 'صفحة فيسبوك الرسمية' : 'Official Facebook Page'}</span>
            </a>
          </li>
          <li>
            <a
              href={BRAND_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#B54268] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#B54268]" />
              <span>TikTok · @dr.mahi.cosmetics</span>
            </a>
          </li>
          <li className="text-[11px] text-neutral-600 pt-1 leading-relaxed">
            {lang === 'ar'
              ? 'المنصورة — حي الجامعة (بجوار مسجد الصباحي الشارع المقابل لكاو اند مانكي) · هاتف 01520135373'
              : 'Mansoura — Hay El-Gameaa (next to El-Sabahy Mosque) · Tel 01520135373'}
          </li>
        </ul>
        <p className="text-[11px] text-neutral-500 mt-4">
          {lang === 'ar' ? 'الدفع عند الاستلام أو بالبطاقات البنكية' : 'Cash on Delivery · Visa · Mastercard'}
        </p>
      </div>
    </div>

    <div className="border-t border-neutral-200/80 py-4 px-4 text-center text-[11px] text-neutral-500">
      © {new Date().getFullYear()} {BRAND_CONFIG.name[lang]}.{' '}
      {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
    </div>
  </footer>
);
