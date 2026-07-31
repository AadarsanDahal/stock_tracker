"use client";

import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  onAdd: () => void;
}

export default function Header({ onAdd }: HeaderProps) {
  return (
    <header className="animate-fade-slide-up flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-secondary)]/80 backdrop-blur-md px-6 py-4 lg:px-10">
      <div className="flex items-center gap-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-blue-dim)] text-sm font-mono text-[var(--accent-blue)] animate-pulse-glow">
          K
        </span>
        <div>
          <h1 className="font-mono text-sm font-semibold tracking-wider text-[var(--text-primary)] uppercase">
            Krafter's Tech
          </h1>
          <p className="text-xs text-[var(--text-muted)] -mt-0.5">
            Equipment Inventory
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button
          onClick={onAdd}
          className="group relative flex items-center gap-2 rounded-full border border-[var(--accent-blue)]/30 bg-[var(--accent-blue-dim)] px-5 py-2 text-sm font-medium text-[var(--accent-blue)] transition-all duration-300 hover:border-[var(--accent-blue)]/60 hover:bg-[var(--accent-blue)]/15 hover:shadow-[var(--accent-blue-glow)]"
        >
          <span className="text-lg leading-none transition-transform duration-300 group-hover:rotate-90">
            +
          </span>
          <span className="font-mono text-xs tracking-wider uppercase">
            Add Equipment
          </span>
        </button>
      </div>
    </header>
  );
}
