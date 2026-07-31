"use client";

import { useState, useEffect } from "react";
import { Product } from "@/lib/types";

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: Omit<Product, "id">) => void;
  onCancel: () => void;
}

const emptyForm = { name: "", description: "", quantity: "", price: "" };

export default function ProductForm({
  product,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [form, setForm] = useState(emptyForm);
  const isEdit = !!product;

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        description: product.description,
        quantity: String(product.quantity),
        price: String(product.price),
      });
    } else {
      setForm(emptyForm);
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      quantity: Math.max(0, parseInt(form.quantity) || 0),
      price: Math.max(0, parseFloat(form.price) || 0),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-elevated)]"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-mono text-sm font-semibold tracking-wider uppercase text-[var(--text-primary)]">
          {isEdit ? "Edit Equipment" : "New Equipment"}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          ✕
        </button>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
          Name
        </label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g. Oscilloscope 4000"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] px-4 py-2.5 font-mono text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-blue)]/50 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.08)]"
        />
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
          Description
        </label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Optional details..."
          rows={3}
          className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] px-4 py-2.5 font-mono text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-blue)]/50 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.08)]"
        />
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
            Quantity
          </label>
          <input
            type="number"
            min={0}
            required
            value={form.quantity}
            onChange={(e) =>
              setForm({ ...form, quantity: e.target.value })
            }
            placeholder="e.g. 10"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] px-4 py-2.5 font-mono text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-blue)]/50 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.08)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)]">
            Price (Rs.)
          </label>
          <input
            type="number"
            step={0.01}
            min={0}
            required
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
            placeholder="e.g. 29.99"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] px-4 py-2.5 font-mono text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-200 focus:border-[var(--accent-blue)]/50 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.08)]"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-tertiary)] py-2.5 font-mono text-xs tracking-wider text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-[var(--accent-blue)] py-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--bg-primary)] transition-all duration-200 hover:brightness-110 hover:shadow-[var(--accent-blue-glow)]"
        >
          {isEdit ? "Update" : "Add Item"}
        </button>
      </div>
    </form>
  );
}
