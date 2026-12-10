import React from 'react';
import { Coffee, Home, Moon, Sun } from 'lucide-react';
import type { NavTab } from '../types';

interface LeftSidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  theme: 'dark' | 'light';
  onToggleTheme: (theme: 'dark' | 'light') => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
}) => {
  return (
    <aside
      aria-label="Sidebar Navigation"
      className="hidden md:flex flex-col justify-between w-24 fixed top-0 left-0 h-[100dvh] min-h-screen z-50 bg-[#34200F] border-r border-[#493020] pt-5 pb-20 px-2.5 select-none"
    >
      {/* TOP: Logo, Brand Name, POS Label */}
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center text-center gap-1">
          <div className="w-11 h-11 rounded-2xl bg-[#B96718] text-white flex items-center justify-center shadow-md shadow-[#B96718]/25">
            <Coffee className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold text-[#FFF8EF] tracking-tight mt-1">
            Suvaicious
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-widest text-[#C4AD97]">
            POS
          </span>
        </div>

        {/* MAIN NAVIGATION: Dashboard only */}
        <nav className="w-full flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-current={activeTab === 'dashboard' ? 'page' : undefined}
            className={`w-full flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-[18px] text-[11px] font-semibold transition-colors duration-200 cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-[#B96718] text-white shadow-lg shadow-[#B96718]/25'
                : 'bg-transparent text-[#C4AD97] hover:bg-[#493020] hover:text-[#FFF8EF]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
        </nav>
      </div>

      {/* BOTTOM: Theme Toggle Pill, Branch Info & Shift Status */}
      <div className="flex flex-col items-center gap-3 pt-4 border-t border-[#493020]">
        <button
          type="button"
          onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#3D2614] border border-[#493020] text-[#FFF8EF] hover:border-[#B96718]/60 text-[10px] font-semibold transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Moon className="w-3.5 h-3.5 shrink-0" />
              <span>Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 shrink-0" />
              <span>Light</span>
            </>
          )}
        </button>

        <div className="text-center space-y-0.5">
          <p className="text-[10px] font-semibold text-[#FFF8EF] leading-tight">
            Main Branch
          </p>
          <p className="text-[9px] font-medium text-emerald-400 flex items-center justify-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            Shift Open
          </p>
        </div>
      </div>
    </aside>
  );
};
