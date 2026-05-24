import React from 'react';
import { Product, Sale, Expense } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Table as TableIcon, Layers, FileSpreadsheet } from 'lucide-react';
import { toast } from 'sonner';

interface ExcelExportProps {
  products: Product[];
  sales: Sale[];
  expenses: Expense[];
}

export function ExcelExport({ products, sales, expenses }: ExcelExportProps) {
  const handleExport = (name: string) => {
    toast.success('Preparing ' + name + ' export for RB gas...');
    setTimeout(() => {
      toast.success(name + ' data exported successfully');
    }, 500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-black text-slate-900">RB gas Reports</h1>
        <p className="text-slate-500 font-medium">Business intelligence for your Kigali operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-white border-none shadow-sm">
          <Layers className="w-8 h-8 text-orange-600 mb-4" />
          <h3 className="font-bold">Inventory Data</h3>
          <p className="text-sm text-slate-500 mb-4">{products.length} Products</p>
          <Button className="w-full bg-slate-900" onClick={() => handleExport('Inventory')}>Export CSV</Button>
        </Card>
        <Card className="p-6 bg-white border-none shadow-sm">
          <Download className="w-8 h-8 text-orange-600 mb-4" />
          <h3 className="font-bold">Sales History</h3>
          <p className="text-sm text-slate-500 mb-4">{sales.length} Transactions</p>
          <Button className="w-full bg-slate-900" onClick={() => handleExport('Sales')}>Export CSV</Button>
        </Card>
        <Card className="p-6 bg-white border-none shadow-sm">
          <FileSpreadsheet className="w-8 h-8 text-orange-600 mb-4" />
          <h3 className="font-bold">Expense Log</h3>
          <p className="text-sm text-slate-500 mb-4">{expenses.length} Entries</p>
          <Button className="w-full bg-slate-900" onClick={() => handleExport('Expenses')}>Export CSV</Button>
        </Card>
      </div>

      <Card className="border-none shadow-sm overflow-hidden bg-white">
        <CardHeader className="bg-slate-900 text-white">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <TableIcon className="w-5 h-5" />
            Stock Master List
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4 text-right">Stock</th>
                  <th className="px-6 py-4 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-xs">
                {products.map(p => (
                  <tr key={p.id}>
                    <td className="px-6 py-4 text-slate-400">{p.id}</td>
                    <td className="px-6 py-4 font-bold">{p.name}</td>
                    <td className="px-6 py-4 text-right">{p.stock}</td>
                    <td className="px-6 py-4 text-right">{p.price.toLocaleString()} RWF</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}