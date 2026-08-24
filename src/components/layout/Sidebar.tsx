import React from 'react';
import { LayoutDashboard, History, User, Wallet } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'history', label: 'Expense History', icon: <History size={18} /> },
  { id: 'profile', label: 'Profile', icon: <User size={18} /> },
];

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {

  return (
    <aside
      className="w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col shrink-0 h-screen"
      aria-label="Main navigation"
    >
      {/* Logo Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
        <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center shadow-md shadow-teal-600/20">
          <Wallet size={20} className="text-white" />
        </div>
        <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          FinTrack
        </span>
      </div>

      {/* Navigation Items (Dashboard, Expense History, Profile) */}
      <nav className="flex-1 px-4 py-6 space-y-1.5" aria-label="Sidebar navigation">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium
                transition-all duration-150 cursor-pointer
                ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-teal-50 dark:hover:bg-slate-800/80 hover:text-teal-600 dark:hover:text-teal-400'
                }
              `}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </nav>


    </aside>
  );
};
