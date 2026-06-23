import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Dashboard } from './pages/Dashboard';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addExpenseOpen, setAddExpenseOpen] = useState(false);

  // Placeholder for non-dashboard pages
  const renderPage = () => {
    if (activeTab === 'dashboard') {
      return <Dashboard key={String(addExpenseOpen)} />;
    }
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-4xl mb-3">🚧</p>
          <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 capitalize">
            {activeTab}
          </h2>
          <p className="text-sm text-slate-400 mt-1">This page is coming soon.</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onMenuToggle={() => setSidebarOpen(true)}
        />

        {renderPage()}

        {/* Mobile bottom nav */}
        <MobileNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onAddExpense={() => setAddExpenseOpen((v) => !v)}
        />
      </div>
    </div>
  );
}
