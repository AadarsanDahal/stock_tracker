"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Product, Stats } from "@/lib/types";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/api";
import Header from "@/app/components/layout/Header";
import StatsBar from "@/app/components/dashboard/StatsBar";
import SearchBar from "@/app/components/dashboard/SearchBar";
import ProductCard from "@/app/components/products/ProductCard";
import ProductForm from "@/app/components/products/ProductForm";
import DeleteConfirm from "@/app/components/products/DeleteConfirm";
import Modal from "@/app/components/ui/Modal";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [mutating, setMutating] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [newIds, setNewIds] = useState<Set<number>>(new Set());
  const [leavingIds, setLeavingIds] = useState<Set<number>>(new Set());
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
    id: number;
  } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const visibleProducts = useMemo(
    () => filtered.filter((p) => !leavingIds.has(p.id)),
    [filtered, leavingIds]
  );

  const stats: Stats = {
    totalProducts: products.length,
    lowStock: products.filter((p) => p.quantity > 0 && p.quantity <= 5).length,
    totalValue: products.reduce((sum, p) => sum + p.price * p.quantity, 0),
  };

  const handleAdd = async (data: Omit<Product, "id">) => {
    setMutating(true);
    try {
      const created = await createProduct(data);
      setProducts((prev) => [created, ...prev]);
      setNewIds((prev) => new Set(prev).add(created.id));
      setAddOpen(false);
      showToast("Equipment added", "success");
      setTimeout(
        () => setNewIds((prev) => { const n = new Set(prev); n.delete(created.id); return n; }),
        600
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create");
      showToast("Failed to add equipment", "error");
    } finally {
      setMutating(false);
    }
  };

  const handleEdit = async (data: Omit<Product, "id">) => {
    if (!editTarget) return;
    setMutating(true);
    try {
      const updated = await updateProduct(editTarget.id, data);
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      setEditTarget(null);
      showToast("Equipment updated", "success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update");
      showToast("Failed to update equipment", "error");
    } finally {
      setMutating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setMutating(true);
    try {
      await deleteProduct(deleteTarget.id);
      setLeavingIds((prev) => new Set(prev).add(deleteTarget.id));
      setDeleteTarget(null);
      showToast("Equipment removed", "success");
      setTimeout(() => {
        setLeavingIds((prev) => {
          const n = new Set(prev);
          n.delete(deleteTarget.id);
          return n;
        });
        setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      }, 320);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
      showToast("Failed to remove equipment", "error");
    } finally {
      setMutating(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header onAdd={() => setAddOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8 lg:py-10">
        <div className="mb-6">
          <StatsBar stats={stats} />
        </div>

        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {error && (
          <div className="animate-slide-down mb-4 flex items-center justify-between rounded-lg border border-[var(--danger)]/20 bg-[var(--danger)]/8 px-4 py-3">
            <span className="text-sm text-[var(--danger)]">{error}</span>
            <button
              onClick={() => setError(null)}
              className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              ✕
            </button>
          </div>
        )}

        {toast && (
          <div
            key={toast.id}
            className="animate-toast-in mb-4 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm shadow-[var(--shadow-elevated)]"
            style={{
              borderColor:
                toast.type === "success"
                  ? "var(--accent-green)"
                  : "var(--danger)",
              background:
                toast.type === "success"
                  ? "rgba(5, 150, 105, 0.06)"
                  : "rgba(220, 38, 38, 0.06)",
              color:
                toast.type === "success"
                  ? "var(--accent-green)"
                  : "var(--danger)",
            }}
          >
            <span>{toast.type === "success" ? "✓" : "✕"}</span>
            <span className="flex-1">{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="opacity-60 hover:opacity-100"
            >
              ✕
            </button>
          </div>
        )}

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs tracking-widest uppercase text-[var(--text-muted)]">
              {loading
                ? "Inventory"
                : `Inventory · ${visibleProducts.length} item${visibleProducts.length !== 1 ? "s" : ""}`
                + (searchQuery && visibleProducts.length !== products.length
                  ? ` (filtered from ${products.length})`
                  : "")}
            </h2>
            <button
              onClick={load}
              disabled={loading}
              className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--accent-blue)] disabled:opacity-50"
            >
              {loading ? "↻ loading" : "↻ refresh"}
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5"
                >
                  <div className="mb-3 h-3 w-16 rounded bg-[var(--bg-tertiary)] animate-pulse" />
                  <div className="mb-2 h-4 w-3/4 rounded bg-[var(--bg-tertiary)] animate-pulse" />
                  <div className="mb-4 h-3 w-1/2 rounded bg-[var(--bg-tertiary)] animate-pulse" />
                  <div className="h-px bg-[var(--border)]" />
                  <div className="mt-3 flex justify-between">
                    <div className="h-4 w-14 rounded bg-[var(--bg-tertiary)] animate-pulse" />
                    <div className="h-4 w-10 rounded bg-[var(--bg-tertiary)] animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="animate-fade-in flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] py-20">
              <span className="mb-3 text-2xl text-[var(--text-muted)]">⊡</span>
              <p className="font-mono text-sm text-[var(--text-muted)]">
                {searchQuery
                  ? "No items match your search"
                  : "No equipment registered"}
              </p>
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-4 rounded-full border border-[var(--accent-blue)]/30 bg-[var(--accent-blue-dim)] px-5 py-2 font-mono text-xs tracking-wider text-[var(--accent-blue)] transition-all hover:border-[var(--accent-blue)]/60 hover:shadow-[var(--accent-blue-glow)]"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  onClick={() => setAddOpen(true)}
                  className="mt-4 rounded-full border border-[var(--accent-blue)]/30 bg-[var(--accent-blue-dim)] px-5 py-2 font-mono text-xs tracking-wider text-[var(--accent-blue)] transition-all hover:border-[var(--accent-blue)]/60 hover:shadow-[var(--accent-blue-glow)]"
                >
                  + Add First Item
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  isNew={newIds.has(product.id)}
                  isExiting={leavingIds.has(product.id)}
                  onEdit={setEditTarget}
                  onDelete={setDeleteTarget}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Modal
        open={addOpen}
        onClose={() => !mutating && setAddOpen(false)}
        title="Add Equipment"
      >
        <ProductForm
          onSubmit={handleAdd}
          onCancel={() => !mutating && setAddOpen(false)}
        />
      </Modal>

      <Modal
        open={!!editTarget}
        onClose={() => !mutating && setEditTarget(null)}
        title="Edit Equipment"
      >
        <ProductForm
          product={editTarget}
          onSubmit={handleEdit}
          onCancel={() => !mutating && setEditTarget(null)}
        />
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => !mutating && setDeleteTarget(null)}
        title="Remove Equipment"
      >
        {deleteTarget && (
          <DeleteConfirm
            product={deleteTarget}
            onConfirm={handleDelete}
            onCancel={() => !mutating && setDeleteTarget(null)}
            loading={mutating}
          />
        )}
      </Modal>
    </div>
  );
}
