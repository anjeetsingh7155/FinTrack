import React, { useState, useEffect } from 'react';
import {
  Plus,
  IndianRupee,
  Tag,
  TrendingUp,
  Receipt,
  PieChart as PieIcon,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { expenseApi, BackendExpense, CreateExpensePayload } from '../services/api';
import { CATEGORIES, Category } from '../types/finance';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';

const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#0D9488',
  Shopping: '#F59E0B',
  'Bills & Utilities': '#3B82F6',
  Transportation: '#8B5CF6',
  Entertainment: '#EC4899',
  'Health & Fitness': '#10B981',
  Housing: '#6366F1',
  Others: '#64748B',
};

export const Dashboard: React.FC<{
  addModalOpen: boolean;
  onCloseAddModal: () => void;
  onOpenAddModal: () => void;
  onNavigateToHistory: () => void;
}> = ({ addModalOpen, onCloseAddModal, onOpenAddModal, onNavigateToHistory }) => {
  const [expenses, setExpenses] = useState<BackendExpense[]>([]);
  const [loading, setLoading] = useState(true);

  // New Expense Form State
  const [form, setForm] = useState<CreateExpensePayload>({
    title: '',
    amount: '' as any,
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CreateExpensePayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const data = await expenseApi.getExpenses();
      setExpenses(data);
    } catch (err: any) {
      console.error('Failed to load expenses on dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // Form handling
  const validateForm = (): boolean => {
    const errs: Partial<Record<keyof CreateExpensePayload, string>> = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Date is required';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setSubmitting(true);
      const created = await expenseApi.createExpense({
        ...form,
        amount: Number(form.amount),
      });
      setExpenses((prev) => [created, ...prev]);
      setForm({
        title: '',
        amount: '' as any,
        category: 'Food & Dining',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
      setFormErrors({});
      onCloseAddModal();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to add expense');
    } finally {
      setSubmitting(false);
    }
  };

  // Metrics Calculations
  const totalExpenseAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyExpenses = expenses.filter((exp) => {
    const d = new Date(exp.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  const monthlyTotal = monthlyExpenses.reduce((sum, item) => sum + item.amount, 0);
  const avgExpense = expenses.length > 0 ? Math.round(totalExpenseAmount / expenses.length) : 0;

  // Category Pie Data
  const categoryTotals: Record<string, number> = {};
  expenses.forEach((exp) => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });
  const categoryChartData = Object.keys(categoryTotals).map((cat) => ({
    name: cat,
    value: categoryTotals[cat],
    color: CATEGORY_COLORS[cat] || '#0D9488',
  }));

  // Monthly Bar Chart Data (last 6 months)
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyChartDataMap: Record<string, number> = {};
  
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const key = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(2)}`;
    monthlyChartDataMap[key] = 0;
  }

  expenses.forEach((exp) => {
    const d = new Date(exp.date);
    const key = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(2)}`;
    if (monthlyChartDataMap[key] !== undefined) {
      monthlyChartDataMap[key] += exp.amount;
    }
  });

  const monthlyChartData = Object.keys(monthlyChartDataMap).map((m) => ({
    month: m,
    amount: monthlyChartDataMap[m],
  }));

  return (
    <main className="flex-1 overflow-y-auto pb-20 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Dashboard Summary
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Overview of your current monthly spending and financial habits.
            </p>
          </div>
          <Button onClick={onOpenAddModal} className="shrink-0 cursor-pointer">
            <Plus size={18} />
            <span className="hidden sm:inline">Add Expense</span>
          </Button>
        </div>

        {/* Overview Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Spent</span>
              <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <IndianRupee size={18} />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{totalExpenseAmount.toLocaleString('en-IN')}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Lifetime recorded expenses</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">This Month</span>
              <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <TrendingUp size={18} />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{monthlyTotal.toLocaleString('en-IN')}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Current month total</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Transactions</span>
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Receipt size={18} />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{expenses.length}</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Logged expenses</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Avg / Transaction</span>
              <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <Tag size={18} />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              ₹{avgExpense.toLocaleString('en-IN')}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Average per transaction</p>
          </div>
        </div>

        {/* Visual Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="text-teal-600 dark:text-teal-400" size={18} />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Monthly Spending Trend
                </h3>
              </div>
            </div>

            {loading ? (
              <div className="h-60 bg-slate-50 dark:bg-slate-900 animate-pulse rounded-xl" />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.3} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(val: number) => [`₹${val.toLocaleString('en-IN')}`, 'Spent']}
                      contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                      }}
                    />
                    <Bar dataKey="amount" fill="#0D9488" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <PieIcon className="text-teal-600 dark:text-teal-400" size={18} />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Category Breakdown
                </h3>
              </div>
            </div>

            {loading ? (
              <div className="h-60 bg-slate-50 dark:bg-slate-900 animate-pulse rounded-xl" />
            ) : categoryChartData.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center p-4">
                <p className="text-xs text-slate-400">No category data to display</p>
              </div>
            ) : (
              <div className="h-64 w-full flex flex-col items-center justify-center">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={categoryChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {categoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val: number) => [`₹${val.toLocaleString('en-IN')}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>

                <div className="flex flex-wrap justify-center gap-2 mt-2 max-h-16 overflow-y-auto px-1">
                  {categoryChartData.slice(0, 5).map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 rounded-md"
                    >
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Transactions Preview */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Recent Transactions
            </h3>
            <button
              onClick={onNavigateToHistory}
              className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-14 bg-slate-50 dark:bg-slate-900 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : expenses.length === 0 ? (
            <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-xs">
              No transactions recorded yet. Click "+ Add Expense" to start!
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {expenses.slice(0, 5).map((exp) => (
                <div key={exp._id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                      <IndianRupee size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {exp.title}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">
                        {exp.category} • {new Date(exp.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
                    -₹{exp.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Expense Modal */}
      <Modal isOpen={addModalOpen} onClose={onCloseAddModal} title="Add New Expense">
        <form onSubmit={handleAddExpense} className="space-y-4">
          <Input
            label="Expense Title"
            type="text"
            placeholder="e.g. Grocery shopping"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            error={formErrors.title}
            required
          />

          <Input
            label="Amount (₹)"
            type="number"
            placeholder="e.g. 750"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value as any })}
            error={formErrors.amount}
            required
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            error={formErrors.date}
            required
          />

          <Input
            label="Notes (Optional)"
            type="text"
            placeholder="e.g. Bought veggies and fruit"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />

          <div className="flex gap-3 pt-3">
            <Button
              type="button"
              variant="secondary"
              onClick={onCloseAddModal}
              className="flex-1 cursor-pointer"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="flex-1 cursor-pointer">
              {submitting ? 'Saving...' : 'Add Expense'}
            </Button>
          </div>
        </form>
      </Modal>
    </main>
  );
};
