import { useState, useEffect } from 'react';
import { Product, Sale, Expense } from './types';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: '4-Burner Gas Cooker (Stainless)',
    category: 'Cookers',
    price: 150000,
    stock: 12,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/38655365-40ba-4528-9265-ffe4500eb1ce/gas-cooker-1-b7714a9c-1779624685321.webp'
  },
  {
    id: '2',
    name: '2-Burner Tabletop Stove',
    category: 'Cookers',
    price: 45000,
    stock: 25,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/38655365-40ba-4528-9265-ffe4500eb1ce/gas-cooker-2-51914b5a-1779624685631.webp'
  },
  {
    id: '3',
    name: '12.5kg Gas Cylinder (Full)',
    category: 'Gas',
    price: 35000,
    stock: 50,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/38655365-40ba-4528-9265-ffe4500eb1ce/gas-cylinder-1-a52282ec-1779624686206.webp'
  },
  {
    id: '4',
    name: 'Safety Regulator & Hose Kit',
    category: 'Accessories',
    price: 15000,
    stock: 100,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/38655365-40ba-4528-9265-ffe4500eb1ce/accessories-kit-1-edc9d4a4-1779624688592.webp'
  },
  {
    id: '5',
    name: 'Luxury 5-Burner Range Cooker',
    category: 'Cookers',
    price: 450000,
    stock: 5,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/38655365-40ba-4528-9265-ffe4500eb1ce/luxury-gas-range-1-e0389a22-1779624686124.webp'
  }
];

export function useStore() {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('rb_gas_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem('rb_gas_sales');
    return saved ? JSON.parse(saved) : [];
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('rb_gas_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('rb_gas_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('rb_gas_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('rb_gas_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addSale = (sale: Sale) => {
    setSales(prev => [...prev, sale]);
    setProducts(prev => prev.map(p => {
      const item = sale.items.find(i => i.productId === p.id);
      if (item) {
        return { ...p, stock: p.stock - item.quantity };
      }
      return p;
    }));
  };

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [...prev, expense]);
  };

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return {
    products,
    sales,
    expenses,
    addSale,
    addExpense,
    updateProduct,
    addProduct,
    deleteProduct
  };
}