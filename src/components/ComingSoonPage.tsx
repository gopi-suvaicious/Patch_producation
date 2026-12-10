import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface ComingSoonPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onGoToCatalogue: () => void;
}

export const ComingSoonPage: React.FC<ComingSoonPageProps> = ({
  title,
  description,
  icon: Icon,
  onGoToCatalogue,
}) => {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-8 text-center shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/30 flex items-center justify-center mx-auto mb-4">
          <Icon className="w-7 h-7 text-[var(--accent-primary)]" />
        </div>
        <h1 className="text-xl font-bold text-[var(--text-primary)] mb-2">{title}</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">{description}</p>
        <button
          type="button"
          onClick={onGoToCatalogue}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Open Catalogue
        </button>
      </div>
    </div>
  );
};
