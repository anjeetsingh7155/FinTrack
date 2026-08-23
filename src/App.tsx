import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useTheme } from './hooks/useTheme';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { ExpenseHistory } from './pages/ExpenseHistory';
import { Profile } from './pages/Profile';
import { Wallet } from 'lucide-react';

const MainApp: React.FC = () => {
  const { user, loading } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [addExpenseModalOpen, setAddExpenseModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center animate-bounce text-white">
            <Wallet size={20} />
          </div>
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            addModalOpen={addExpenseModalOpen}
            onCloseAddModal={() => setAddExpenseModalOpen(false)}
            onOpenAddModal={() => setAddExpenseModalOpen(true)}
            onNavigateToHistory={() => setActiveTab('history')}
          />
        );
      case 'history':
        return <ExpenseHistory onOpenAddModal={() => setAddExpenseModalOpen(true)} />;
      case 'profile':
        return <Profile />;
      default:
        return (
          <Dashboard
            addModalOpen={addExpenseModalOpen}
            onCloseAddModal={() => setAddExpenseModalOpen(false)}
            onOpenAddModal={() => setAddExpenseModalOpen(true)}
            onNavigateToHistory={() => setActiveTab('history')}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onNavigateToProfile={() => setActiveTab('profile')}
        />
        {renderPage()}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
