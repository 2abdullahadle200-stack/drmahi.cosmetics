import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Facebook,
  HeartHandshake,
  Instagram,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/storeData';
import { Language } from '../types/store';

interface DrMahiPortfolioProps {
  lang: Language;
  onBackToShop: () => void;
  onOpenGuides: () => void;
}

const PORTRAITS = [
  {
    id: 1,
    src: '/assets/aistudio/dr_mahi_portrait_1.jpg',
    title: { ar: 'شغف الجمال الحقيقي', en: 'Passion For Authentic Beauty' },
    caption: {
      ar: 'الجمال يبدأ بالاختيار الصح — كل منتج بنختاره لكِ بعد دراسة وتجربة دقيقة.',
      en: 'Beauty starts with the right choice — every item is selected with care and expertise.',
    },
  },
  {
    id: 2,
    src: '/assets/aistudio/dr_mahi_portrait_2.jpg',
    title: { ar: 'استشارات بشرة علمية', en: 'Science-Backed Consultations' },
    caption: {
      ar: 'نصائح صيدلانية مخصصة لنوع بشرتك واحتياجاتك اليومية بأبسط خطوات.',
      en: 'Personalized pharmacist guidance tailored to your exact skin type and goals.',
    },
  },
  {
    id: 3,
    src: '/assets/aistudio/dr_mahi_portrait_3.jpg',
    title: { ar: 'ثقة وأمان في كل اختيار', en: 'Trusted Guidance Every Step' },
    caption: {
      ar: 'علاقتنا بتبدأ بعد الشراء مش بتنتهي عنده — نتابع معكِ النتائج خطوة بخطوة.',
      en: 'Our relationship starts after you shop — guiding your routine every step of the way.',
    },
  },
  {
    id: 4,
    src: '/assets/aistudio/dr_mahi_portrait_4.jpg',
    title: { ar: 'داخل فرع د. ماهي بالمنصورة', en: 'Inside Our Mansoura Boutique' },
    caption: {
      ar: 'تشكيلة متكاملة من أشهر ماركات الميك أب والعناية الكورية الأصلية 100%.',
      en: 'A curated boutique of authentic global makeup & Korean skincare essentials.',
    },
  },
];

export const DrMahiPortfolio: React.FC<DrMahiPortfolioProps> = ({
  lang,
  onBackToShop,
  onOpenGuides,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PORTRAITS[activeIndex];

  const handleCycleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PORTRAITS.length);
  };

  return (
    <div className="w-full bg-gradient-to-b from-[#FFF5F8] via-[#FFFBFC] to-[#FDF2F6]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10 sm:space-y-14">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-rose-200/80 text-xs font-bold text-[#681C39] hover:bg-[#FDF2F6] transition-colors shadow-xs cursor-pointer"
          >
            <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            <span>{lang === 'ar' ? 'الرجوع للمتجر' : 'Back to Store'}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#B54268] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{BRAND_CONFIG.instagramHandle}</span>
          </span>
        </div>

        {/* Hero Editorial Bio & Interactive Portrait Switcher */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive Featured Portrait — clicking switches smoothly to the next portrait */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={handleCycleNext}
              className="group relative w-full max-w-[360px] aspect-[4/5] rounded-[28px] overflow-hidden bg-white p-2 shadow-[0_24px_56px_rgba(143,45,78,0.18)] border border-rose-100 cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              aria-label={lang === 'ar' ? 'اضغطي للتبديل بين صور د. ماهي' : 'Tap to switch Dr. Mahi portrait'}
            >
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#FDF2F6]">
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.title[lang]}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 animate-fade"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A0B18]/85 via-[#2A0B18]/35 to-transparent p-4 text-start text-white">
                  <p className="text-[10px] font-semibold tracking-wider text-[#FFD8E6] uppercase">
                    {activeIndex + 1} / {PORTRAITS.length}
                  </p>
                  <p className="text-sm font-bold leading-snug mt-0.5">{current.title[lang]}</p>
                </div>
              </div>
            </button>

            <p className="text-[11px] font-medium text-[#8F6877] mt-3 text-center">
              {lang === 'ar'
                ? 'اضغطي على الصورة للتبديل بين إطلالات د. ماهي ✨'
                : 'Tap the portrait to switch between Dr. Mahi looks ✨'}
            </p>
          </div>

          {/* Bio Copy & Highlights */}
          <div className="lg:col-span-7 text-center lg:text-start space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-rose-200/80 text-[#8F2D4E] text-xs font-bold shadow-xs">
              <Award className="w-4 h-4 text-[#B54268]" />
              <span>
                {lang === 'ar'
                  ? 'صيدلانية وخبيرة تجميل وعناية بالبشرة'
                  : 'Pharmacist & Beauty Consultant'}
              </span>
            </div>

            <div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#331420] leading-[1.15]">
                {lang === 'ar' ? 'د. ماهي' : 'Dr. Mahi'}
                <span className="block text-xl sm:text-2xl font-sans font-semibold text-[#B54268] mt-1.5">
                  {BRAND_CONFIG.name[lang]}
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#5A3946] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {lang === 'ar'
                ? 'د. ماهي صيدلانية وخبيرة تجميل أسست براند د. ماهي كوزماتيكس عن شغف حقيقي بالعلم والجمال. رسالتنا إن كل بنت تختار الصح لبشرتها من غير حيرة ولا منتجات مجهولة المصدر — بتوجيه صيدلاني صادق، وتشكيلة أصلية 100% من أشهر ماركات الميك أب والعناية الكورية العالمية.'
                : 'Dr. Mahi is a dedicated pharmacist and beauty consultant who founded Dr. Mahi Cosmetics out of a true passion for safe skincare and authentic beauty. Her mission is helping every woman choose the right products with honest scientific guidance and 100% original global makeup & Korean skincare.'}
            </p>

            {/* Caption reflecting the currently selected portrait */}
            <div className="rounded-2xl bg-white border border-rose-100 p-4 shadow-xs text-start">
              <p className="text-[11px] font-bold text-[#B54268]">{current.title[lang]}</p>
              <p className="text-xs sm:text-sm text-[#4A2B38] mt-1 leading-relaxed">
                “{current.caption[lang]}”
              </p>
            </div>

            {/* Key Stats Strip */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              {[
                {
                  value: '100%',
                  label: lang === 'ar' ? 'منتجات أصلية' : 'Authentic',
                },
                {
                  value: '8.4K+',
                  label: lang === 'ar' ? 'متابعة على إنستجرام' : 'IG Community',
                },
                {
                  value: '27',
                  label: lang === 'ar' ? 'محافظة نوصل لها' : 'Governorates',
                },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl bg-white border border-rose-100 py-3 px-2 text-center shadow-xs"
                >
                  <p className="text-lg sm:text-xl font-extrabold text-[#B54268] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-[10px] sm:text-xs font-semibold text-[#5A3946] mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={onBackToShop}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B54268] hover:bg-[#8F2D4E] text-white text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{lang === 'ar' ? 'تسوقي اختيارات د. ماهي' : 'Shop Dr. Mahi Picks'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenGuides}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FDF2F6] text-[#681C39] border border-rose-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#B54268]" />
                <span>{lang === 'ar' ? 'أدلة الروتين والنصائح' : 'Routine Guides'}</span>
              </button>
            </div>

            {/* Compact Boutique Address, Phone & Social Links Directly Under Bio */}
            <div className="rounded-2xl bg-white border border-rose-100 p-4 shadow-xs text-start space-y-3 mt-2">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-[11px] font-bold text-[#8F2D4E]">
                    {lang === 'ar' ? 'الفرع الرئيسي' : 'Flagship Boutique'}
                  </p>
                  <p className="text-xs text-[#4A2B38] leading-relaxed font-medium">
                    {lang === 'ar'
                      ? 'المنصورة — حي الجامعة (بجوار مسجد الصباحي الشارع المقابل لكاو اند مانكي)'
                      : 'Mansoura — Hay El-Gameaa (next to El-Sabahy Mosque, opp. Cow & Monkey)'}
                  </p>
                  <a
                    href={`tel:${BRAND_CONFIG.hotline}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B54268] hover:text-[#8F2D4E] transition-colors tabular-nums pt-0.5"
                    dir="ltr"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{BRAND_CONFIG.hotline}</span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-rose-50">
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#E1306C] to-[#B54268] text-white hover:opacity-95 text-[11px] font-bold transition-opacity shadow-xs"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BRAND_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#331420] hover:bg-[#4A1E2F] text-white text-[11px] font-bold transition-colors shadow-xs"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
                <a
                  href={BRAND_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-xs transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current" aria-hidden="true">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 4-Portrait Sliced Gallery */}
        <section className="space-y-4">
          <div className="text-center sm:text-start">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B54268] uppercase">
              {lang === 'ar' ? 'ألبوم د. ماهي' : 'Portrait Gallery'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#331420] mt-1">
              {lang === 'ar' ? 'لحظات من داخل د. ماهي كوزماتيكس' : 'Moments Inside Dr. Mahi Cosmetics'}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {PORTRAITS.map((portrait, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={portrait.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative rounded-2xl overflow-hidden bg-white p-1.5 transition-all cursor-pointer text-start ${
                    isSelected
                      ? 'ring-2 ring-[#B54268] border border-[#B54268] shadow-[0_12px_28px_rgba(181,66,104,0.22)] -translate-y-1'
                      : 'border border-rose-100 hover:border-[#B54268]/50 hover:shadow-md'
                  }`}
                >
                  <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#FDF2F6]">
                    <img
                      src={portrait.src}
                      alt={portrait.title[lang]}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-1.5 pt-2 pb-1">
                    <p
                      className={`text-[11px] font-bold truncate ${
                        isSelected ? 'text-[#B54268]' : 'text-[#331420]'
                      }`}
                    >
                      {portrait.title[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Brand Promise Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: ShieldCheck,
              title: lang === 'ar' ? 'أصالة مضمونة 100%' : '100% Guaranteed Authentic',
              body:
                lang === 'ar'
                  ? 'كل مستحضر ميك أب وعناية بالبشرة مصدره موثوق ومضمون — لا نبيع أي منتج مقلد أو مجهول المصدر.'
                  : 'Every skincare and makeup product comes directly from trusted authentic sources.',
            },
            {
              icon: HeartHandshake,
              title: lang === 'ar' ? 'متابعة ودعم بعد الشراء' : 'Ongoing Personal Care',
              body:
                lang === 'ar'
                  ? 'د. ماهي وفريقها يتابعون معكِ لاختيار الروتين المناسب لبشرتك وضمان أفضل نتيجة.'
                  : 'Dr. Mahi guides you in selecting the exact routine suited to your skin goals.',
            },
            {
              icon: Truck,
              title: lang === 'ar' ? 'توصيل أو استلام من الفرع' : 'Delivery or Branch Pickup',
              body:
                lang === 'ar'
                  ? 'تحضير وتغليف راقي لطلبك قبل وصولك للاستلام من فرع المنصورة، أو التوصيل لكل المحافظات.'
                  : 'Thoughtfully prepared for Mansoura branch pickup or shipped nationwide across Egypt.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-white border border-rose-100 p-5 shadow-xs space-y-2.5"
            >
              <div className="w-10 h-10 rounded-full bg-[#FDF2F6] text-[#B54268] flex items-center justify-center">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#331420]">{pillar.title}</h3>
              <p className="text-xs text-[#6B4B58] leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
