import React, { useState } from 'react';
import { Product, Sale, SaleItem } from '@/lib/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ShoppingCart, Trash2, Plus, Minus, CheckCircle, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface POSProps {
  products: Product[];
  addSale: (sale: Sale) => void;
}

export function POS({ products, addSale }: POSProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'free_delivery'>('pickup');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      toast.error('Product out of stock');
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          toast.error('Insufficient stock');
          return prev;
        }
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        productId: product.id,
        name: product.name,
        quantity: 1,
        price: product.price
      }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const product = products.find(p => p.id === productId);
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        if (product && newQty > product.stock) {
          toast.error('Insufficient stock');
          return item;
        }
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    const sale: Sale = {
      id: Math.random().toString(36).substring(2, 9),
      items: cart,
      total,
      date: new Date().toISOString(),
      deliveryType
    };

    addSale(sale);
    setCart([]);
    toast.success('Sale completed successfully!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input 
              placeholder="Search cookers, cylinders, accessories..." 
              className="pl-10 border-none bg-slate-50 focus-visible:ring-orange-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={product.id}
              >
                <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow bg-white">
                  <div className="relative aspect-square">
                    <img src={product.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2">
                      <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-white/90">
                        {product.stock} in stock
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-slate-900 truncate">{product.name}</h3>
                    <p className="text-lg font-black text-orange-600 mt-2">{product.price.toLocaleString()} RWF</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button 
                      className="w-full bg-slate-900"
                      onClick={() => addToCart(product)}
                      disabled={product.stock <= 0}
                    >
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="lg:col-span-4">
        <Card className="bg-white shadow-xl border-none flex flex-col h-[calc(100vh-160px)] sticky top-8">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-orange-500" />
              Checkout
            </h2>
          </div>

          <div className="flex-1 overflow-auto p-6 space-y-4">
            {cart.map(item => (
              <div key={item.productId} className="flex gap-4 p-3 bg-slate-50 rounded-xl relative">
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm truncate">{item.name}</h4>
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => updateQuantity(item.productId, -1)} className="w-6 h-6 rounded bg-white border flex items-center justify-center">-</button>
                    <span className="text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, 1)} className="w-6 h-6 rounded bg-white border flex items-center justify-center">+</button>
                  </div>
                </div>
                <div className="text-right flex flex-col justify-between items-end">
                  <button onClick={() => removeFromCart(item.productId)} className="text-slate-300 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  <p className="font-bold text-sm">{(item.price * item.quantity).toLocaleString()} RWF</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-slate-50 border-t space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setDeliveryType('pickup')} className={cn("p-2 rounded-lg border text-[10px] font-bold", deliveryType === 'pickup' ? "bg-slate-900 text-white" : "bg-white text-slate-400")}>PICKUP</button>
              <button onClick={() => setDeliveryType('free_delivery')} className={cn("p-2 rounded-lg border text-[10px] font-bold", deliveryType === 'free_delivery' ? "bg-orange-600 text-white border-orange-600" : "bg-white text-slate-400")}>FREE KIGALI</button>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-lg font-black">Total</span>
              <span className="text-2xl font-black text-orange-600">{total.toLocaleString()} RWF</span>
            </div>
            <Button className="w-full h-12 bg-orange-600 text-lg font-bold" onClick={handleCheckout} disabled={cart.length === 0}>Complete Sale</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}