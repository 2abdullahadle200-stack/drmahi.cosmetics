import React, { useState } from 'react';
import { Play, X, ExternalLink, Instagram, Facebook, MessageCircle, Volume2 } from 'lucide-react';
import { BRAND_CONFIG } from '../data/storeData';
import { Language, VideoReel } from '../types/store';

interface ReelsShowcaseProps {
  reels: VideoReel[];
  lang: Language;
}

export const ReelsShowcase: React.FC<ReelsShowcaseProps> = ({ reels, lang }) => {
  const [activeReel, setActiveReel] = useState<VideoReel | null>(null);

  return (
    <section id="reels-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-9">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#D9296B]">
            {BRAND_CONFIG.instagramHandle} · {BRAND_CONFIG.tagline[lang]}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#331420] mt-1">
            {lang === 'ar'
              ? 'فيديوهات وريلز من داخل د. ماهي كوزماتيكس'
              : 'Inside Dr. Mahi Cosmetics — Real Videos & Reels'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-xl">
            {lang === 'ar'
              ? 'اضغطي على أي فيديو لمشاهدته بالصوت الكامل مباشرة داخل الموقع — عروض السيزون، SHEGLAM، KIKO Milano، وTopface.'
              : 'Tap any video to watch with full audio directly inside the store — seasonal offers, SHEGLAM, KIKO Milano & Topface.'}
          </p>
        </div>

        {/* Social & WhatsApp Quick Links */}
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#EC4889] via-[#D9296B] to-[#9E2150] text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shadow-xs"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'إنستجرام' : 'Instagram'}</span>
          </a>
          <a
            href={BRAND_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#331420] text-white text-xs font-semibold hover:bg-[#4A1E2F] transition-colors whitespace-nowrap"
          >
            <Facebook className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'فيسبوك' : 'Facebook'}</span>
          </a>
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={lang === 'ar' ? 'تواصلي معنا عبر واتساب' : 'Chat on WhatsApp'}
            title={lang === 'ar' ? 'واتساب' : 'WhatsApp'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-transform hover:scale-105 active:scale-95 shadow-xs shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4.5 h-4.5 fill-current"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Vertical 9:16 Video Reels Grid — Plays real uploaded MP4 footage */}
      <div className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
        {reels.map((reel) => (
          <button
            key={reel.id}
            type="button"
            onClick={() => setActiveReel(reel)}
            className="group relative w-[235px] sm:w-[255px] lg:w-auto aspect-[9/15] shrink-0 snap-start rounded-3xl overflow-hidden bg-[#2D101B] text-start shadow-[0_14px_32px_rgba(217,41,107,0.16)] border border-[#F7D2E2]/80 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9296B]"
          >
            {reel.videoUrl ? (
              <video
                src={`${reel.videoUrl}#t=0.4`}
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <img
                src={reel.coverUrl}
                alt={reel.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#240914]/92 via-[#240914]/15 to-black/15" />

            {/* Top Row: Platform + Duration */}
            <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[#331420] text-[10px] font-bold shadow-xs">
                {reel.platform === 'instagram' ? (
                  <Instagram className="w-3 h-3 text-[#D9296B]" />
                ) : (
                  <Facebook className="w-3 h-3 text-[#331420]" />
                )}
                <span>{reel.platform === 'instagram' ? 'Reels' : 'Video'}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white text-[10px] font-semibold tabular-nums">
                <Volume2 className="w-3 h-3" />
                <span>{reel.duration}</span>
              </span>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/92 backdrop-blur-md text-[#D9296B] shadow-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <Play className="w-6 h-6 fill-[#D9296B] ms-0.5" />
              </div>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-4 start-3.5 end-3.5 text-white">
              <h3 className="text-sm font-bold leading-snug line-clamp-2 drop-shadow-sm">
                {reel.title[lang]}
              </h3>
              <p className="text-[11px] text-white/85 mt-1 line-clamp-2 leading-relaxed">
                {reel.caption[lang]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Inline Full-Sound Video Player Modal */}
      {activeReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setActiveReel(null)}
            aria-label="Close video"
            className="fixed inset-0 bg-[#1B0810]/85 backdrop-blur-sm animate-fade cursor-pointer"
          />
          <div className="relative z-10 w-full max-w-[390px] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/15 animate-sheet">
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close"
              className="absolute top-3 end-3 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[9/16] max-h-[78vh] w-full bg-black flex items-center justify-center">
              {activeReel.videoUrl ? (
                <video
                  src={activeReel.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <img
                  src={activeReel.coverUrl}
                  alt={activeReel.title[lang]}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="bg-[#240B15] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-xs font-bold truncate">{activeReel.title[lang]}</h3>
                <p className="text-[11px] text-white/75 truncate">{activeReel.caption[lang]}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={BRAND_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#D9296B] hover:bg-[#B02056] text-white text-[11px] font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'اطلبي' : 'Order'}</span>
                </a>
                <a
                  href={activeReel.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open social page"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
