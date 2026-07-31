"use client";

import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  index: number;
  isNew?: boolean;
  isExiting?: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

function quantityColor(qty: number): string {
  if (qty === 0) return "var(--danger)";
  if (qty <= 5) return "var(--accent-amber)";
  return "var(--accent-green)";
}

function getStaggerClass(index: number): string {
  const idx = Math.min(index + 1, 8);
  return `stagger-${idx}`;
}

export default function ProductCard({
  product,
  index,
  isNew,
  isExiting,
  onEdit,
  onDelete,
}: ProductCardProps) {
  const animClass = isExiting
    ? "animate-fade-slide-out"
    : isNew
      ? "animate-scale-pop-in"
      : "animate-fade-slide-up";

  const delayClass = isExiting || isNew ? "" : getStaggerClass(index);

  return (
    <div
      className={`${animClass} ${delayClass} group relative flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--accent-blue)]/30 hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5`}
    >
      <div className="absolute right-3 top-3 flex gap-1.5 opacity-0 transition-all duration-200 group-hover:opacity-100">
        <button
          onClick={() => onEdit(product)}
          className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--bg-tertiary)] text-xs text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-blue-dim)] hover:text-[var(--accent-blue)]"
          aria-label="Edit"
        >
          ✎
        </button>
        <button
          onClick={() => onDelete(product)}
          className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--bg-tertiary)] text-xs text-[var(--text-muted)] transition-colors hover:bg-[var(--danger)]/15 hover:text-[var(--danger)]"
          aria-label="Delete"
        >
          ✕
        </button>
      </div>

      <div className="mb-4">
        <div className="mb-1 flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: quantityColor(product.quantity) }}
          />
          <span
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: quantityColor(product.quantity) }}
          >
            {product.quantity === 0
              ? "Out of Stock"
              : product.quantity <= 5
                ? "Low Stock"
                : "In Stock"}
          </span>
        </div>
        <h3 className="font-mono text-sm font-semibold leading-tight text-[var(--text-primary)]">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
            {product.description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-lg font-bold text-[var(--text-primary)]">
            Rs.{product.price.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs text-[var(--text-muted)]">qty</span>
          <span
            className="font-mono text-sm font-semibold"
            style={{ color: quantityColor(product.quantity) }}
          >
            {product.quantity}
          </span>
        </div>
      </div>
    </div>
  );
}
