import { Product } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.statusText}`);
  return res.json();
}

export async function fetchProducts(): Promise<Product[]> {
  return request<Product[]>("/Products");
}

export async function fetchProductById(id: number): Promise<Product> {
  return request<Product>(`/products/${id}`);
}

export async function fetchProductByName(name: string): Promise<Product> {
  return request<Product>(`/products/by-name/${encodeURIComponent(name)}`);
}

export async function createProduct(
  product: Omit<Product, "id">
): Promise<Product> {
  return request<Product>("/products", {
    method: "POST",
    body: JSON.stringify(product),
  });
}

export async function updateProduct(
  id: number,
  product: Omit<Product, "id">
): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(product),
  });
}

export async function deleteProduct(id: number): Promise<Product> {
  return request<Product>(`/products/${id}`, { method: "DELETE" });
}
