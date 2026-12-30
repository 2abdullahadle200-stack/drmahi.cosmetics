import React from 'react';
import { Home, LayoutGrid, Tag, ShoppingCart, MoreHorizontal } from 'lucide-react';
import { UI_COPY } from '../data/storeData';
import { Language, StoreTab } from '../types/store';

interface BottomNavProps {
  activeTab: StoreTab;
  lang: Language;
  cartCount: number;
  onSelectTab: (tab: StoreTab) => void;
  onOpenCart: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  lang,
  cartCount,
  onSelectTab,
  onOpenCart,
}) => {
  const items: { id: StoreTab; label: string; icon: React.ReactNode; isCart?: boolean }[] = [
    { id: 'home', label: UI_COPY.home[lang], icon: <Home className="w-5 h-5" /> },
    { id: 'categories', label: UI_COPY.categories[lang], icon: <LayoutGrid className="w-5 h-5" /> },
    { id: 'deals', label: UI_COPY.deals[lang], icon: <Tag className="w-5 h-5" /> },
    { id: 'cart', label: UI_COPY.cart[lang], icon: <ShoppingCart className="w-5 h-5" />, isCart: true },
    { id: 'more', label: UI_COPY.more[lang], icon: <MoreHorizontal className="w-5 h-5" /> },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 start-0 end-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 shadow-[0_-2px_12px_rgba(0,0,0,0.05)]"
    >
      <div className="grid grid-cols-5 h-[60px]">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (item.isCart ? onOpenCart() : onSelectTab(item.id))}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
                isActive ? 'text-[#B54268]' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <span className="relative">
                {item.icon}
                {item.isCart && cartCount > 0 && (
                  <span className="absolute -top-1.5 -end-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B54268] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className={`text-[10px] tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
