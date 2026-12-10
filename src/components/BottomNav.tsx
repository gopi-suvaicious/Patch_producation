import React from 'react';
import { LayoutGrid, ClipboardList, Warehouse } from 'lucide-react';
import type { NavTab } from '../types';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'catalogue', label: 'Catalogue', icon: LayoutGrid },
  { id: 'production', label: 'Production', icon: ClipboardList },
  { id: 'stock', label: 'Stock', icon: Warehouse },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-nav)] backdrop-blur-md border-t border-[var(--border-color)] transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-around">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex flex-col items-center justify-center gap-1 px-4 py-1.5 rounded-xl transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform duration-150 ${
                  isActive ? 'scale-105 stroke-[2.25]' : 'stroke-[1.75] group-hover:scale-105'
                }`}
              />
              <span className={`text-[11px] leading-none tracking-wide ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
