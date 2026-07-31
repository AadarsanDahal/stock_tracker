"use client";

import { Stats } from "@/lib/types";

interface StatsBarProps {
  stats: Stats;
}

function StatCard({
  label,
  value,
  accent,
  delay,
}: {
  label: string;
  value: string | number;
  accent: string;
  delay: string;
}) {
  return (
    <div
      className={`animate-fade-slide-up ${delay} flex flex-col gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--border-active)]/30`}
    >
      <span className="font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
        {label}
      </span>
      <span
        className="font-mono text-2xl font-bold tracking-tight"
        style={{ color: accent }}
      >
        {value}
      </span>
    </div>
  );
}

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        label="Total Items"
        value={stats.totalProducts}
        accent="var(--accent-blue)"
        delay="stagger-1"
      />
      <StatCard
        label="Low Stock"
        value={stats.lowStock}
        accent="var(--accent-amber)"
        delay="stagger-2"
      />
      <StatCard
        label="Inventory Value"
        value={`Rs.${stats.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        accent="var(--accent-green)"
        delay="stagger-3"
      />
    </div>
  );
}
