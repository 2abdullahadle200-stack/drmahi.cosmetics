import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { BrandPoster, Language } from '../types/store';

interface BrandGalleryProps {
  posters: BrandPoster[];
  lang: Language;
}

type FilterKey = 'all' | 'routine' | 'offer' | 'story';

export const BrandGallery: React.FC<BrandGalleryProps> = ({ posters, lang }) => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activePoster, setActivePoster] = useState<BrandPoster | null>(null);

  const visiblePosters = useMemo(
    () => (filter === 'all' ? posters : posters.filter((p) => p.category === filter)),
    [posters, filter]
  );

  const tabs: { id: FilterKey; label: { ar: string; en: string } }[] = [
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: 'routine', label: { ar: 'أدلة الروتين', en: 'Routines' } },
    { id: 'offer', label: { ar: 'العروض والمسابقات', en: 'Offers' } },
    { id: 'story', label: { ar: 'عن د. ماهي', en: 'Our Story' } },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#B54268] uppercase">
            {lang === 'ar' ? 'معرض د. ماهي كوزماتيكس' : 'Dr. Mahi Cosmetics Lookbook'}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#331420] mt-1">
            {lang === 'ar'
              ? 'أدلة الروتين وقصة البراند'
              : 'Routine Guides, Offers & Brand Story'}
          </h2>
        </div>

        {/* Clean Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B54268] text-white shadow-xs'
                    : 'bg-[#FDF2F6] text-[#5A3946] hover:bg-[#FAE0E8]'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Poster Grid — Full uncropped cards with tap-to-zoom lightbox */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {visiblePosters.map((poster) => (
          <button
            key={poster.id}
            type="button"
            onClick={() => setActivePoster(poster)}
            className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-rose-100 hover:border-[#B54268]/45 hover:shadow-[0_12px_28px_rgba(181,66,104,0.14)] transition-all text-start cursor-pointer"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FDF2F6]">
              <img
                src={poster.imageUrl}
                alt={poster.title[lang]}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#331420]/0 group-hover:bg-[#331420]/10 transition-colors" />
              <span className="absolute top-2.5 start-2.5 px-2.5 py-0.5 rounded-full bg-white/92 backdrop-blur-sm text-[#8F2D4E] text-[10px] font-bold shadow-xs">
                {poster.tag[lang]}
              </span>
            </div>
            <div className="p-2.5">
              <p className="text-[11px] font-bold text-[#331420] line-clamp-2 leading-snug group-hover:text-[#B54268] transition-colors">
                {poster.title[lang]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox for reading Arabic routine infographics crisply */}
      {activePoster && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <button
            type="button"
            onClick={() => setActivePoster(null)}
            aria-label="Close image"
            className="fixed inset-0 bg-[#1B0810]/88 backdrop-blur-sm animate-fade cursor-pointer"
          />
          <div className="relative z-10 max-w-3xl w-full max-h-[92vh] rounded-3xl overflow-hidden bg-white shadow-2xl flex flex-col animate-sheet">
            <button
              type="button"
              onClick={() => setActivePoster(null)}
              aria-label="Close"
              className="absolute top-3 end-3 z-20 w-9 h-9 rounded-full bg-[#331420]/80 hover:bg-[#B54268] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#FDF2F6] flex items-center justify-center overflow-auto max-h-[82vh]">
              <img
                src={activePoster.imageUrl}
                alt={activePoster.title[lang]}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
            <div className="px-5 py-3 bg-white border-t border-rose-100 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-[#B54268] uppercase tracking-wider">
                  {activePoster.tag[lang]}
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#331420]">
                  {activePoster.title[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
