import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  editMode: boolean;
  onEdit: (product: Product) => void;
  onToggleAvailability: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  editMode,
  onEdit,
  onToggleAvailability,
  onDelete,
}) => {
  return (
    <div
      className={`group bg-[#FFFFFF] rounded-[24px] overflow-hidden shadow-sm border border-[#E2E8F0] flex flex-col transition-all duration-200 ease-in-out translate-y-0 hover:-translate-y-[5px] hover:border-[#D97720] hover:shadow-[0_8px_20px_rgba(90,50,20,0.12)] ${
        !product.available ? 'opacity-80' : ''
      }`}
    >
      {/* Compact Product Image (~135px height) */}
      <div className="relative h-[135px] w-full bg-[#F8FAFC] overflow-hidden shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            !product.available ? 'grayscale-[45%]' : ''
          }`}
          loading="lazy"
        />

        {/* Status Indicator Badge */}
        <button
          type="button"
          onClick={() => onToggleAvailability(product.id)}
          title={product.available ? 'Click to mark unavailable' : 'Click to mark available'}
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold shadow-sm backdrop-blur-sm cursor-pointer transition-colors ${
            product.available
              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'
              : 'bg-stone-900/85 text-stone-300 border border-stone-500/30'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              product.available ? 'bg-emerald-400' : 'bg-stone-400'
            }`}
          />
          {product.available ? 'Available' : 'Unavailable'}
        </button>

        {/* Delete button in Edit Mode */}
        {editMode && (
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            aria-label={`Delete ${product.name}`}
            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Compact Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-[14px] font-bold text-[#352315] leading-snug line-clamp-1">
            {product.name}
          </h3>
          <p className="text-[11px] font-medium text-[#8C7865] mt-0.5">{product.category}</p>
        </div>

        {/* Thin Horizontal Separator */}
        <div className="my-2.5 border-t border-[#E2E8F0]" />

        {/* Price & Edit Button */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#B96718]">
            ₹{product.price.toFixed(0)}
          </span>

          <button
            type="button"
            onClick={() => onEdit(product)}
            aria-label={`Edit ${product.name}`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border border-transparent bg-[var(--edit-btn-bg)] text-[var(--edit-btn-text)] group-hover:bg-[var(--edit-btn-hover-bg)] group-hover:text-[var(--edit-btn-hover-text)] hover:bg-[var(--edit-btn-hover-bg)] hover:text-[var(--edit-btn-hover-text)] transition-all duration-200 ease-in-out cursor-pointer"
          >
            <Pencil className="w-3 h-3" />
            <span>Edit</span>
          </button>
        </div>
      </div>
    </div>
  );
};
