export interface Product {
  id: number;
  name: string;
  description: string;
  quantity: number;
  price: number;
}

export interface Stats {
  totalProducts: number;
  lowStock: number;
  totalValue: number;
}
