import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Product, Sale, Expense } from '@/lib/types';
import { TrendingUp, TrendingDown, Package, DollarSign, Truck, ShoppingCart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { cn } from '@/lib/utils';

interface DashboardProps {
  products: Product[];
  sales: Sale[];
  expenses: Expense[];
}

export function Dashboard({ products, sales, expenses }: DashboardProps) {
  const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
  const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const lowStockCount = products.filter(p => p.stock < 10).length;

  const last7DaysSales = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const daySales = sales
      .filter(s => s.date.startsWith(dateStr))
      .reduce((acc, s) => acc + s.total, 0);
    return {
      date: d.toLocaleDateString('en-US', { weekday: 'short' }),
      amount: daySales
    };
  });

  const categoryData = products.reduce((acc: any[], p) => {
    const existing = acc.find(a => a.name === p.category);
    if (existing) {
      existing.value += p.stock;
    } else {
      acc.push({ name: p.category, value: p.stock });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">RB gas Overview</h1>
          <p className="text-slate-500 mt-1">Manage your gas cookers and delivery operations in Kigali</p>
        </div>
        <div className="bg-orange-50 px-4 py-2 rounded-full border border-orange-100 flex items-center gap-2">
          <Truck className="w-4 h-4 text-orange-600" />
          <span className="text-sm font-semibold text-orange-700">Free Kigali Delivery Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Revenue" 
          value={totalRevenue.toLocaleString() + ' RWF'} 
          icon={<DollarSign className="w-5 h-5" />} 
          trend="up"
          className="bg-white border-none shadow-sm"
        />
        <StatCard 
          title="Total Expenses" 
          value={totalExpenses.toLocaleString() + ' RWF'} 
          icon={<TrendingDown className="w-5 h-5" />} 
          trend="down"
          color="text-red-600"
          className="bg-white border-none shadow-sm"
        />
        <StatCard 
          title="Net Profit" 
          value={netProfit.toLocaleString() + ' RWF'} 
          icon={<TrendingUp className="w-5 h-5" />} 
          trend="up"
          color="text-emerald-600"
          className="bg-white border-none shadow-sm"
        />
        <StatCard 
          title="Low Stock Alert" 
          value={lowStockCount} 
          icon={<Package className="w-5 h-5" />} 
          trend={lowStockCount > 5 ? 'down' : 'up'}
          color={lowStockCount > 5 ? 'text-amber-600' : 'text-emerald-600'}
          className="bg-white border-none shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Weekly Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={last7DaysSales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="amount" stroke="#f97316" strokeWidth={3} dot={{fill: '#f97316', strokeWidth: 2, r: 4}} activeDot={{r: 6, strokeWidth: 0}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Stock by Category</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} width={80} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" fill="#f97316" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Recent Sales Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sales.slice(-5).reverse().map((sale) => (
              <div key={sale.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Sale #{sale.id.slice(0, 5)}</p>
                    <p className="text-sm text-slate-500">{new Date(sale.date).toLocaleTimeString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">+{sale.total.toLocaleString()} RWF</p>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full", 
                    sale.deliveryType === 'free_delivery' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                  )}>
                    {sale.deliveryType === 'free_delivery' ? 'FREE DELIVERY' : 'PICKUP'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon, trend, color = "text-slate-900", className = "" }: any) {
  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-center justify-between mb-2">
        <div className="p-2 rounded-lg bg-slate-50 text-slate-600">
          {icon}
        </div>
        <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", 
          trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
        )}>
          {trend === 'up' ? 'active' : 'low'}
        </span>
      </div>
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <p className={cn("text-2xl font-bold mt-1", color)}>{value}</p>
    </Card>
  );
}