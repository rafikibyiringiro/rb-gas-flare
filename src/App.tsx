import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/pages/Dashboard';
import { POS } from '@/pages/POS';
import { Inventory } from '@/pages/Inventory';
import { Expenses } from '@/pages/Expenses';
import { ExcelExport } from '@/pages/ExcelExport';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const store = useStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard {...store} />;
      case 'pos':
        return <POS {...store} />;
      case 'inventory':
        return <Inventory {...store} />;
      case 'expenses':
        return <Expenses {...store} />;
      case 'excel':
        return <ExcelExport {...store} />;
      default:
        return <Dashboard {...store} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
      <Toaster position="top-right" />
    </div>
  );
}

export default App;