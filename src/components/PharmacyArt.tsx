import React from 'react';
import { ArtVariant } from '../types/store';

export const DR_MAHI_LOGO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-30_at_11.05.46_AM_1a461718.jpeg';

export const PharmacyCrest: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-full overflow-hidden ring-2 ring-[#F8CBE0] shadow-xs bg-[#E63175] shrink-0 ${className}`}
  >
    <img
      src={DR_MAHI_LOGO_URL}
      alt="Dr Mahi Cosmetics"
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover scale-[1.06]"
    />
  </span>
);

export const ProductArt: React.FC<{ variant: ArtVariant; className?: string }> = ({
  variant,
  className = 'w-full h-full',
}) => {
  switch (variant) {
    case 'medications':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="34" ry="6" fill="#000000" fillOpacity="0.09" />
          {/* Blister pack behind */}
          <rect x="20" y="34" width="32" height="48" rx="4" transform="rotate(-12 20 34)" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.5" />
          <circle cx="30" cy="46" r="3.5" fill="#F87171" />
          <circle cx="42" cy="43" r="3.5" fill="#F87171" />
          <circle cx="33" cy="58" r="3.5" fill="#F87171" />
          <circle cx="45" cy="55" r="3.5" fill="#F87171" />
          <circle cx="36" cy="70" r="3.5" fill="#F87171" />
          <circle cx="48" cy="67" r="3.5" fill="#F87171" />
          {/* Amber medicine bottle */}
          <rect x="34" y="42" width="30" height="52" rx="6" fill="#92400E" />
          <rect x="38" y="45" width="7" height="44" rx="3" fill="#B45309" fillOpacity="0.55" />
          <rect x="40" y="30" width="18" height="12" rx="2.5" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.2" />
          <rect x="34" y="55" width="30" height="22" fill="#FFFBEB" />
          <rect x="39" y="61" width="20" height="2.5" rx="1" fill="#92400E" fillOpacity="0.7" />
          <rect x="39" y="66" width="14" height="2" rx="1" fill="#92400E" fillOpacity="0.4" />
          {/* Clear capsule bottle */}
          <rect x="64" y="50" width="28" height="44" rx="6" fill="#F9FAFB" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="69" y="39" width="18" height="11" rx="2.5" fill="#9B1C2C" />
          <rect x="68" y="68" width="9" height="4.5" rx="2.2" transform="rotate(-25 68 68)" fill="#DC2626" />
          <rect x="78" y="72" width="9" height="4.5" rx="2.2" transform="rotate(20 78 72)" fill="#F59E0B" />
          <rect x="71" y="80" width="9" height="4.5" rx="2.2" transform="rotate(12 71 80)" fill="#DC2626" />
        </svg>
      );

    case 'vitamins':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="98" rx="32" ry="6" fill="#000000" fillOpacity="0.09" />
          <rect x="26" y="46" width="24" height="46" rx="5" fill="#B45309" />
          <rect x="30" y="37" width="16" height="9" rx="2" fill="#E5E7EB" />
          <rect x="26" y="58" width="24" height="18" fill="#FEF3C7" />
          <rect x="46" y="38" width="30" height="55" rx="6" fill="#9A3412" />
          <rect x="51" y="27" width="20" height="11" rx="2.5" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.2" />
          <rect x="46" y="51" width="30" height="24" fill="#FFFFFF" />
          <circle cx="61" cy="60" r="5" fill="#F59E0B" />
          <rect x="52" y="68" width="18" height="2.5" rx="1" fill="#9A3412" fillOpacity="0.6" />
          <rect x="72" y="48" width="24" height="44" rx="5" fill="#065F46" />
          <rect x="76" y="39" width="16" height="9" rx="2" fill="#FFFFFF" />
          <rect x="72" y="60" width="24" height="16" fill="#ECFDF5" />
          <circle cx="24" cy="34" r="7" fill="#F59E0B" fillOpacity="0.8" />
          <circle cx="96" cy="34" r="6" fill="#3B82F6" fillOpacity="0.75" />
        </svg>
      );

    case 'laboratory':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="34" ry="6" fill="#000000" fillOpacity="0.09" />
          {/* Beaker */}
          <path d="M68 28h12v18l14 28a6 6 0 0 1-5.4 8.7H59.4A6 6 0 0 1 54 74l14-28V28Z" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.6" />
          <path d="M61 63h26l6 11a4 4 0 0 1-3.6 5.8H58.6A4 4 0 0 1 55 74l6-11Z" fill="#9B1C2C" fillOpacity="0.22" />
          <rect x="65" y="25" width="18" height="4" rx="2" fill="#94A3B8" />
          {/* Mortar */}
          <path d="M22 60h42c0 17-9 28-21 28S22 77 22 60Z" fill="#F3E8E2" stroke="#9A8C85" strokeWidth="1.6" />
          <ellipse cx="43" cy="60" rx="21" ry="5" fill="#E7D6CE" stroke="#9A8C85" strokeWidth="1.4" />
          <rect x="44" y="34" width="8" height="32" rx="4" transform="rotate(28 44 34)" fill="#D6C4BC" stroke="#8C7B74" strokeWidth="1.2" />
          <rect x="31" y="88" width="24" height="5" rx="2.5" fill="#C9B4AA" />
        </svg>
      );

    case 'skincare':
    case 'moisturizer_pump':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="28" ry="6" fill="#000000" fillOpacity="0.09" />
          <rect x="38" y="36" width="44" height="60" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="38" y="48" width="44" height="28" fill="#1D4E89" />
          <rect x="45" y="56" width="30" height="4" rx="2" fill="#FFFFFF" />
          <rect x="48" y="64" width="24" height="2.5" rx="1" fill="#BFDBFE" />
          <rect x="53" y="23" width="14" height="13" rx="2" fill="#E2E8F0" />
          <path d="M48 23h26a2 2 0 0 1 2 2v3H46v-3a2 2 0 0 1 2-2Z" fill="#0F4C81" />
          <path d="M72 25h11a3 3 0 0 1 3 3v3" stroke="#0F4C81" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'haircare':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="34" ry="6" fill="#000000" fillOpacity="0.09" />
          <rect x="28" y="36" width="26" height="58" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <rect x="35" y="24" width="12" height="12" rx="2" fill="#1F2937" />
          <rect x="28" y="52" width="26" height="22" fill="#D97706" fillOpacity="0.22" />
          <rect x="32" y="58" width="18" height="3" rx="1" fill="#92400E" />
          <rect x="58" y="42" width="24" height="52" rx="7" fill="#FEF3C7" stroke="#E5C07B" strokeWidth="1.4" />
          <rect x="64" y="30" width="12" height="12" rx="2" fill="#B45309" />
          <rect x="86" y="52" width="14" height="42" rx="5" fill="#92400E" />
          <rect x="89" y="40" width="8" height="12" rx="2" fill="#FDE68A" />
        </svg>
      );

    case 'babycare':
    case 'baby_bath':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="28" ry="6" fill="#000000" fillOpacity="0.08" />
          <rect x="36" y="34" width="48" height="60" rx="14" fill="#A7F3D0" stroke="#6EE7B7" strokeWidth="1.5" />
          <rect x="46" y="20" width="28" height="14" rx="4" fill="#FDE047" />
          <rect x="42" y="48" width="36" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.94" />
          <circle cx="60" cy="60" r="8" fill="#F59E0B" />
          <circle cx="57" cy="58" r="1.2" fill="#FFFFFF" />
          <circle cx="63" cy="58" r="1.2" fill="#FFFFFF" />
          <path d="M56.5 63c1.5 1.8 5.5 1.8 7 0" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="48" y="72" width="24" height="3" rx="1.5" fill="#10B981" fillOpacity="0.7" />
        </svg>
      );

    case 'baby_oil':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="24" ry="5.5" fill="#000000" fillOpacity="0.09" />
          <rect x="40" y="34" width="40" height="60" rx="12" fill="#2563EB" />
          <rect x="44" y="38" width="7" height="50" rx="3.5" fill="#60A5FA" fillOpacity="0.45" />
          <rect x="49" y="20" width="22" height="14" rx="4" fill="#1E3A8A" />
          <rect x="44" y="47" width="32" height="34" rx="5" fill="#FFFFFF" />
          <circle cx="60" cy="60" r="7" fill="#3B82F6" />
          <rect x="49" y="71" width="22" height="3" rx="1.5" fill="#1D4E89" />
        </svg>
      );

    case 'personalcare':
    case 'deodorant':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="100" rx="24" ry="5" fill="#000000" fillOpacity="0.09" />
          <rect x="38" y="24" width="44" height="72" rx="14" fill="#1E293B" />
          <rect x="38" y="24" width="44" height="24" rx="12" fill="#0F172A" />
          <rect x="41" y="48" width="38" height="38" rx="6" fill="#E5E7EB" />
          <path d="M51 66l9-10 9 10-9 10-9-10Z" fill="#0F172A" />
          <path d="M54 66l6-6 6 6" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="49" y="88" width="22" height="4" rx="2" fill="#475569" />
        </svg>
      );

    case 'devices':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="100" rx="34" ry="6" fill="#000000" fillOpacity="0.09" />
          {/* Monitor device */}
          <rect x="34" y="26" width="52" height="68" rx="12" fill="#111827" />
          <rect x="40" y="34" width="40" height="30" rx="5" fill="#E0F2FE" />
          <text x="60" y="55" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="sans-serif">
            102
          </text>
          <text x="60" y="62" textAnchor="middle" fill="#475569" fontSize="5" fontWeight="600" fontFamily="sans-serif">
            mg/dL
          </text>
          <circle cx="60" cy="77" r="6" fill="#374151" />
          <rect x="52" y="92" width="16" height="8" rx="1.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <rect x="56" y="97" width="8" height="2" rx="1" fill="#9B1C2C" />
        </svg>
      );

    case 'sunscreen':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="100" rx="22" ry="5" fill="#000000" fillOpacity="0.09" />
          <rect x="42" y="36" width="36" height="60" rx="6" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
          <rect x="42" y="52" width="36" height="18" fill="#EA580C" />
          <text x="60" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">
            50+
          </text>
          <rect x="52" y="18" width="16" height="18" rx="3" fill="#F97316" />
          <rect x="48" y="30" width="24" height="6" rx="2" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
        </svg>
      );

    case 'tinted_spf':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="22" ry="5" fill="#000000" fillOpacity="0.09" />
          <path d="M40 24h40l-7 60H47l-7-60Z" fill="#F59E0B" />
          <path d="M43 32h34l-4 36H47l-4-36Z" fill="#FFFFFF" fillOpacity="0.92" />
          <rect x="48" y="42" width="24" height="4" rx="2" fill="#92400E" />
          <rect x="51" y="50" width="18" height="3" rx="1.5" fill="#F59E0B" />
          <rect x="49" y="84" width="22" height="11" rx="3" fill="#D97706" />
        </svg>
      );

    case 'acne_gel':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="22" ry="5" fill="#000000" fillOpacity="0.09" />
          <path d="M40 24h40l-7 60H47l-7-60Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <rect x="40" y="24" width="40" height="10" rx="1" fill="#0D9488" />
          <rect x="47" y="45" width="26" height="4" rx="2" fill="#0F766E" />
          <rect x="49" y="53" width="22" height="3" rx="1.5" fill="#5EEAD4" />
          <rect x="48" y="62" width="24" height="12" rx="3" fill="#F0FDFA" />
          <rect x="50" y="84" width="20" height="11" rx="3" fill="#0F766E" />
        </svg>
      );

    case 'body_splash':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="100" rx="20" ry="5" fill="#000000" fillOpacity="0.09" />
          <rect x="44" y="34" width="32" height="62" rx="9" fill="#FEF3C7" stroke="#E5C07B" strokeWidth="1.4" />
          <rect x="44" y="48" width="32" height="32" fill="#F59E0B" fillOpacity="0.22" />
          <rect x="52" y="18" width="16" height="16" rx="3" fill="#D4AF37" />
          <rect x="48" y="58" width="24" height="4" rx="2" fill="#78350F" />
          <rect x="51" y="66" width="18" height="2.5" rx="1" fill="#B45309" />
        </svg>
      );

    case 'after_sun':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="22" ry="5" fill="#000000" fillOpacity="0.09" />
          <path d="M40 24h40l-7 60H47l-7-60Z" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
          <path d="M42 40h36l-3 24H45l-3-24Z" fill="#10B981" fillOpacity="0.2" />
          <circle cx="60" cy="52" r="9" fill="#FBBF24" />
          <rect x="50" y="69" width="20" height="3" rx="1.5" fill="#047857" />
          <rect x="50" y="84" width="20" height="11" rx="3" fill="#059669" />
        </svg>
      );

    case 'anti_septic_wash':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="100" rx="22" ry="5" fill="#000000" fillOpacity="0.09" />
          <rect x="42" y="28" width="36" height="68" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <rect x="42" y="42" width="36" height="38" fill="#1E5B3A" />
          <rect x="47" y="52" width="26" height="4" rx="2" fill="#FFFFFF" />
          <rect x="49" y="60" width="22" height="2.5" rx="1" fill="#A7F3D0" />
          <rect x="51" y="18" width="18" height="10" rx="2" fill="#1E5B3A" />
        </svg>
      );

    case 'nail_care':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="24" ry="4.5" fill="#000000" fillOpacity="0.08" />
          {/* Box */}
          <rect x="34" y="24" width="32" height="70" rx="4" fill="#FDF2F8" stroke="#F472B6" strokeWidth="1.4" />
          <rect x="34" y="24" width="32" height="22" rx="4" fill="#9B1C2C" />
          <rect x="40" y="32" width="20" height="3" rx="1.5" fill="#FFFFFF" />
          <rect x="40" y="56" width="20" height="3" rx="1.5" fill="#9B1C2C" />
          <rect x="42" y="63" width="16" height="2.5" rx="1" fill="#DB2777" />
          {/* Pen */}
          <rect x="74" y="34" width="10" height="60" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <rect x="74" y="34" width="10" height="20" rx="4" fill="#9B1C2C" />
        </svg>
      );

    case 'omega_bottle':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="26" ry="5.5" fill="#000000" fillOpacity="0.09" />
          <rect x="38" y="38" width="44" height="56" rx="10" fill="#78350F" />
          <rect x="43" y="42" width="8" height="46" rx="4" fill="#D97706" fillOpacity="0.5" />
          <rect x="47" y="24" width="26" height="14" rx="3" fill="#D4AF37" />
          <rect x="38" y="52" width="44" height="26" fill="#FFFBEB" />
          <text x="60" y="69" textAnchor="middle" fill="#78350F" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            OMEGA 3
          </text>
          <ellipse cx="26" cy="84" rx="8" ry="4.2" transform="rotate(-24 26 84)" fill="#F59E0B" />
          <ellipse cx="94" cy="86" rx="7" ry="3.8" transform="rotate(18 94 86)" fill="#FBBF24" />
        </svg>
      );

    case 'vitamin_c_serum':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="20" ry="4.5" fill="#000000" fillOpacity="0.09" />
          <rect x="42" y="44" width="36" height="50" rx="8" fill="#B45309" />
          <rect x="42" y="54" width="36" height="28" fill="#FFFFFF" />
          <rect x="48" y="62" width="24" height="3.5" rx="1.5" fill="#B45309" />
          <rect x="51" y="69" width="18" height="2.5" rx="1" fill="#F59E0B" />
          <rect x="53" y="34" width="14" height="10" rx="2" fill="#E5E7EB" />
          <rect x="56" y="18" width="8" height="16" rx="4" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.2" />
        </svg>
      );

    case 'retinol_cream':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="24" ry="5" fill="#000000" fillOpacity="0.09" />
          <path d="M40 24h40l-7 60H47l-7-60Z" fill="#4C1D95" />
          <rect x="45" y="42" width="30" height="26" rx="3" fill="#FFFFFF" fillOpacity="0.18" />
          <rect x="48" y="49" width="24" height="4" rx="2" fill="#FFFFFF" />
          <rect x="51" y="57" width="18" height="2.5" rx="1" fill="#DDD6FE" />
          <rect x="49" y="84" width="22" height="11" rx="3" fill="#1F2937" />
        </svg>
      );

    case 'hydrating_cleanser':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none">
          <ellipse cx="60" cy="99" rx="26" ry="5.5" fill="#000000" fillOpacity="0.09" />
          <rect x="38" y="36" width="44" height="58" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="38" y="48" width="44" height="28" fill="#0D9488" />
          <rect x="45" y="56" width="30" height="4" rx="2" fill="#FFFFFF" />
          <rect x="49" y="64" width="22" height="2.5" rx="1" fill="#CCFBF1" />
          <rect x="53" y="23" width="14" height="13" rx="2" fill="#E2E8F0" />
          <path d="M48 23h26a2 2 0 0 1 2 2v3H46v-3a2 2 0 0 1 2-2Z" fill="#0F766E" />
        </svg>
      );
  }
};
