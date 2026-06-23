import React from 'react';
import { LayoutDashboard, ArrowLeftRight, PiggyBank, FileText, Plus } from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onAddExpense: () => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'transactions', label: 'Transactions', icon: <ArrowLeftRight size={20} /> },
  { id: 'budgets', label: 'Budgets', icon: <PiggyBank size={20} /> },
  { id: 'reports', label: 'Reports', icon: <FileText size={20} /> },
];

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, onTabChange, onAddExpense }) => {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-2 pb-safe"
      aria-label="Bottom navigation"
    >
      <div className="flex items-center justify-around py-2 relative">
        {navItems.slice(0, 2).map((item) => (
          <MobileNavButton
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            onClick={() => onTabChange(item.id)}
          />
        ))}

        {/* FAB */}
        <button
          onClick={onAddExpense}
          className="w-12 h-12 -mt-5 bg-indigo-500 rounded-full text-white flex items-center justify-center shadow-lg hover:bg-primary-600 active:scale-95 transition-all"
          aria-label="Add expense"
        >
          <Plus size={22} />
        </button>

        {navItems.slice(2).map((item) => (
          <MobileNavButton
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            onClick={() => onTabChange(item.id)}
          />
        ))}
      </div>
    </nav>
  );
};

const MobileNavButton: React.FC<{
  item: { id: string; label: string; icon: React.ReactNode };
  isActive: boolean;
  onClick: () => void;
}> = ({ item, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${
      isActive
        ? 'text-primary-600 dark:text-primary-400'
        : 'text-slate-400 dark:text-slate-500'
    }`}
    aria-current={isActive ? 'page' : undefined}
    aria-label={item.label}
  >
    {item.icon}
    <span className="text-[10px] font-medium">{item.label}</span>
  </button>
);
