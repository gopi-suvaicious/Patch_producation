import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Cake,
  Check,
  ChevronDown,
  Coffee,
  Cookie,
  Croissant,
  Flame,
  LayoutGrid,
  Search,
  Sparkles,
  Utensils,
} from 'lucide-react';
import type { Product } from '../types';

interface CategoryFilterDropdownProps {
  categories: readonly string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  products: Product[];
}

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('all')) return LayoutGrid;
  if (lower.includes('brownie')) return Sparkles;
  if (lower.includes('cake') || lower.includes('dessert')) return Cake;
  if (lower.includes('cookie')) return Cookie;
  if (lower.includes('pastr') || lower.includes('bread') || lower.includes('croissant'))
    return Croissant;
  if (lower.includes('coffee') || lower.includes('beverage') || lower.includes('drink'))
    return Coffee;
  if (lower.includes('biryani') || lower.includes('hot')) return Flame;
  return Utensils;
}

export const CategoryFilterDropdown: React.FC<CategoryFilterDropdownProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  products,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [categorySearch, setCategorySearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Categories': products.length,
    };
    for (const product of products) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredCategories = useMemo(() => {
    const query = categorySearch.trim().toLowerCase();
    if (!query) return categories;
    return categories.filter((cat) => cat.toLowerCase().includes(query));
  }, [categories, categorySearch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    } else {
      setCategorySearch('');
    }
  }, [isOpen]);

  const selectedCount = categoryCounts[selectedCategory] ?? 0;

  return (
    <div ref={containerRef} className="relative sm:w-64">
      {/* Trigger Button (White Pill) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Filter by category"
        className="w-full px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#EADCC9] hover:border-[#B96718]/60 text-sm text-[#352315] flex items-center justify-between gap-2 transition-colors cursor-pointer shadow-sm"
      >
        <div className="flex items-center gap-2 min-w-0">
          <LayoutGrid className="w-4 h-4 text-[#B96718] shrink-0" />
          <span className="truncate font-semibold">{selectedCategory}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8EFE4] text-[#352315]">
            {selectedCount}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#B96718] transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {/* Floating Dropdown Panel */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Category options"
          className="absolute right-0 mt-2 z-50 w-full sm:w-[340px] bg-[#FFFFFF] border border-[#EADCC9] rounded-[18px] shadow-xl p-3 space-y-2.5 transition-all duration-150"
        >
          {/* Search Categories Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#927D69] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={categorySearch}
              onChange={(e) => setCategorySearch(e.target.value)}
              placeholder="Search categories..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FFFCF7] border border-[#EADCC9] text-xs text-[#352315] placeholder-[#927D69] focus:outline-none focus:border-[#B96718]"
            />
          </div>

          {/* Category List */}
          <div className="max-h-64 overflow-y-auto space-y-1 pr-0.5">
            {filteredCategories.length === 0 ? (
              <div className="py-6 text-center text-xs text-[#927D69]">
                No matching categories found
              </div>
            ) : (
              filteredCategories.map((category) => {
                const Icon = getCategoryIcon(category);
                const isSelected = selectedCategory === category;
                const count = categoryCounts[category] ?? 0;

                return (
                  <button
                    key={category}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectCategory(category);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 text-sm transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFF0E2] text-[#B96718] font-semibold'
                        : 'text-[#352315] hover:bg-[#F8EFE4] font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-[#B96718]' : 'text-[#927D69]'
                        }`}
                      />
                      <span className="truncate">{category}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          isSelected
                            ? 'bg-[#FCE3C8] text-[#B96718]'
                            : 'bg-[#F8EFE4] text-[#927D69]'
                        }`}
                      >
                        {count}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-[#B96718]" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
