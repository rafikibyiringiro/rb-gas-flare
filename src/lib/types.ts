export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  date: string;
  deliveryType: 'pickup' | 'free_delivery';
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}