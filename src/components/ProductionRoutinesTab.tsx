import React from 'react';
import { Calendar, Clock, Layers, Plus } from 'lucide-react';
import type { ProductionRoutine } from '../types';

interface ProductionRoutinesTabProps {
  routines: ProductionRoutine[];
}

export const ProductionRoutinesTab: React.FC<ProductionRoutinesTabProps> = ({ routines }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Production Routines</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            Standardized batch schedules and product groupings for kitchen shifts.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            alert('Routine creation workflow will be available in Phase 2.')
          }
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Routine</span>
        </button>
      </div>

      {/* Routines Grid */}
      {routines.length === 0 ? (
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center">
          <Layers className="w-10 h-10 text-[var(--accent-primary)] mx-auto mb-3 opacity-80" />
          <h3 className="text-base font-semibold text-[var(--text-primary)]">No Production Routines Yet</h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Create your first routine to organize daily baking and beverage prep.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {routines.map((routine) => (
            <div
              key={routine.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-primary)]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors shadow-sm"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 px-2.5 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{routine.shift}</span>
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{routine.name}</h3>
              </div>

              <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)] font-medium">
                  <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  {routine.productCount} products
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {routine.lastUpdated}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
