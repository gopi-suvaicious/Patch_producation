import React from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Flame,
  LayoutGrid,
  Package,
} from 'lucide-react';
import { RECENT_ACTIVITY } from '../data/sampleData';
import type { Product } from '../types';

interface DashboardPageProps {
  products: Product[];
  routineCount: number;
  onOpenCatalogue: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  products,
  routineCount,
  onOpenCatalogue,
}) => {
  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const activeProductsCount = products.filter((p) => p.available).length;

  const overviewCards = [
    {
      label: 'Total Products',
      value: products.length,
      subtext: `${activeProductsCount} available today`,
      icon: Package,
    },
    {
      label: 'Batches Planned',
      value: 14,
      subtext: '9 completed · 5 remaining',
      icon: Flame,
    },
    {
      label: 'Production Routines',
      value: routineCount,
      subtext: 'Active shift templates',
      icon: Clock,
    },
    {
      label: 'Units Produced Today',
      value: 248,
      subtext: 'Across 4 categories',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 space-y-6">
      {/* Header / Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent-primary)] uppercase tracking-wider">
            <Coffee className="w-4 h-4" />
            <span>Suvaicious Kitchen &amp; Bakery</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Welcome back, Head Baker
          </h1>
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <Calendar className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>{todayFormatted}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCatalogue}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-colors shadow-lg shadow-[var(--accent-primary)]/20 cursor-pointer self-start sm:self-center"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Open Catalogue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Overview Cards */}
      <section aria-label="Quick Overview">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {overviewCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 flex items-start justify-between shadow-sm"
              >
                <div>
                  <p className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
                    {card.label}
                  </p>
                  <p className="text-3xl font-bold text-[var(--text-primary)] mt-2">{card.value}</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">{card.subtext}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[var(--accent-primary)]" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Today's Production Summary & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Production Summary */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Today&apos;s Production Summary</h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]">
              64% Complete
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-[var(--text-secondary)]">Morning Pastry &amp; Croissants</span>
                <span className="text-[var(--text-primary)] font-medium">48 / 48</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div className="h-full bg-[var(--accent-primary)] rounded-full w-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-[var(--text-secondary)]">Brownies &amp; Cookies</span>
                <span className="text-[var(--text-primary)] font-medium">72 / 96</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div className="h-full bg-[var(--accent-primary)] rounded-full w-3/4" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-[var(--text-secondary)]">Specialty Cakes</span>
                <span className="text-[var(--text-primary)] font-medium">4 / 12</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div className="h-full bg-[var(--accent-primary)] rounded-full w-1/3" />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Next scheduled batch: Red Velvet Cake</span>
            <span className="text-[var(--accent-primary)] font-medium">02:00 PM</span>
          </div>
        </div>

        {/* Recent Production Activity */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recent Production Activity</h2>
            <span className="text-xs text-[var(--text-secondary)]">Live Kitchen Log</span>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {RECENT_ACTIVITY.map((activity) => (
              <div
                key={activity.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      activity.status === 'Completed'
                        ? 'bg-emerald-600/70'
                        : activity.status === 'In Progress'
                          ? 'bg-[var(--accent-primary)]'
                          : 'bg-[var(--text-secondary)]/60'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {activity.item}{' '}
                      <span className="text-[var(--text-secondary)] font-normal">· {activity.quantity}</span>
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {activity.action} at {activity.time}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${
                    activity.status === 'Completed'
                      ? 'bg-emerald-500/10 text-emerald-600'
                      : activity.status === 'In Progress'
                        ? 'bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
