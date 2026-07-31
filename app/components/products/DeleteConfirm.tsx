"use client";

import { Product } from "@/lib/types";

interface DeleteConfirmProps {
  product: Product;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteConfirm({
  product,
  onConfirm,
  onCancel,
  loading,
}: DeleteConfirmProps) {
  return (
    <div className="rounded-xl border border-[var(--danger)]/20 bg-[var(--bg-card)] p-6 shadow-[var(--shadow-elevated)]">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--danger)]/10">
        <span className="text-lg text-[var(--danger)]">⚠</span>
      </div>

      <h2 className="mb-1 mt-4 font-mono text-sm font-semibold text-[var(--text-primary)]">
        Remove Equipment
      </h2>
      <p className="mb-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        Are you sure you want to remove{" "}
        <span className="font-medium text-[var(--text-primary)]">
          {product.name}
        </span>
        ? This cannot be undone.
      </p>

      <div className="mb-4 rounded-lg bg-[var(--bg-tertiary)] p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-muted)]">Qty</span>
          <span className="font-mono text-[var(--text-primary)]">
            {product.quantity}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between text-sm">
          <span className="text-[var(--text-muted)]">Price</span>
          <span className="font-mono text-[var(--text-primary)]">
            Rs.{product.price.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onCancel}
          disabled={loading}
          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] py-2.5 font-mono text-xs tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] disabled:opacity-50"
        >
          Keep Item
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className="flex-1 rounded-lg bg-[var(--danger)] py-2.5 font-mono text-xs font-semibold tracking-wider text-white transition-all duration-200 hover:brightness-110 disabled:opacity-50"
        >
          {loading ? "Removing..." : "Remove"}
        </button>
      </div>
    </div>
  );
}
