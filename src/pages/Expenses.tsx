import React, { useState } from 'react';
import { Expense } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Receipt } from 'lucide-react';
import { toast } from 'sonner';

interface ExpensesProps {
  expenses: Expense[];
  addExpense: (expense: Expense) => void;
}

export function Expenses({ expenses, addExpense }: ExpensesProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newExp: Expense = {
      id: Math.random().toString(36).substring(2, 9),
      description: formData.get('description') as string,
      amount: Number(formData.get('amount')),
      category: formData.get('category') as string,
      date: new Date().toISOString(),
    };
    addExpense(newExp);
    setIsAdding(false);
    toast.success('Expense recorded for RB gas');
  };

  const total = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Expenses</h1>
          <p className="text-slate-500">Track RB gas business costs</p>
        </div>
        <Button className="bg-orange-600 font-bold" onClick={() => setIsAdding(!isAdding)}>
          Record New Expense
        </Button>
      </div>

      <Card className="p-6 bg-slate-900 text-white flex justify-between items-center">
        <div>
          <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Total Spent</p>
          <p className="text-3xl font-black">{total.toLocaleString()} RWF</p>
        </div>
        <Receipt className="w-12 h-12 text-orange-500 opacity-50" />
      </Card>

      {isAdding && (
        <Card className="p-6 bg-white border-2 border-orange-100">
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2"><label className="text-xs font-bold">Description</label><Input name="description" required /></div>
            <div className="space-y-2"><label className="text-xs font-bold">Amount (RWF)</label><Input name="amount" type="number" required /></div>
            <div className="space-y-2"><label className="text-xs font-bold">Category</label><Input name="category" required /></div>
            <Button type="submit" className="bg-orange-600">Save Expense</Button>
          </form>
        </Card>
      )}

      <Card className="bg-white shadow-sm border-none overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr className="text-[10px] font-black uppercase text-slate-500">
              <th className="px-6 py-4">Transaction</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {expenses.map(e => (
              <tr key={e.id}>
                <td className="px-6 py-4">
                  <p className="font-bold">{e.description}</p>
                  <p className="text-xs text-slate-400">{new Date(e.date).toLocaleDateString()}</p>
                </td>
                <td className="px-6 py-4 text-right font-black text-red-600">
                  -{e.amount.toLocaleString()} RWF
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}