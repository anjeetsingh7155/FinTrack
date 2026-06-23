import React, { useState, lazy, Suspense } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { StatCard } from '../components/dashboard/StatCard';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { statCards } from '../data/mockData';
import type { Transaction, AddExpenseForm, Category } from '../types/finance';

const ExpenseChart = lazy(() =>
  import('../components/dashboard/ExpenseChart').then((m) => ({ default: m.ExpenseChart }))
);
const CategoryChart = lazy(() =>
  import('../components/dashboard/CategoryChart').then((m) => ({ default: m.CategoryChart }))
);
const TransactionTable = lazy(() =>
  import('../components/dashboard/TransactionTable').then((m) => ({
    default: m.TransactionTable,
  }))
);

const CATEGORIES: Category[] = [
  'Food & Dining',
  'Shopping',
  'Bills & Utilities',
  'Travel',
  'Entertainment',
  'Income',
  'Others',
];

const emptyForm: AddExpenseForm = {
  amount: '',
  category: 'Food & Dining',
  date: new Date().toISOString().split('T')[0],
  description: '',
};

const ChartSkeleton = () => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 h-72 animate-pulse" />
);

export const Dashboard: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<AddExpenseForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<AddExpenseForm>>({});
  const [extraTransactions, setExtraTransactions] = useState<Transaction[]>([]);

  const validate = (): boolean => {
    const newErrors: Partial<AddExpenseForm> = {};
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      newErrors.amount = 'Enter a valid amount';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      date: new Date(form.date).toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      description: form.description,
      category: form.category,
      type: form.category === 'Income' ? 'income' : 'expense',
      amount: Number(form.amount),
    };
    setExtraTransactions((prev) => [newTx, ...prev]);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(false);
  };

  const handleChange = (field: keyof AddExpenseForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Welcome Back, Anjeet 👋
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Here's what's happening with your finances today.
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)} className="shrink-0" aria-label="Add expense">
            <Plus size={16} />
            <span className="hidden sm:inline">Add Expense</span>
          </Button>
        </div>

        {/* Stat Cards */}
        <section
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
          aria-label="Financial overview"
        >
          {statCards.map((card) => (
            <StatCard key={card.id} card={card} />
          ))}
        </section>

        {/* Charts */}
        <section
          className="grid grid-cols-1 lg:grid-cols-5 gap-4"
          aria-label="Financial charts"
        >
          <div className="lg:col-span-3">
            <Suspense fallback={<ChartSkeleton />}>
              <ExpenseChart />
            </Suspense>
          </div>
          <div className="lg:col-span-2">
            <Suspense fallback={<ChartSkeleton />}>
              <CategoryChart />
            </Suspense>
          </div>
        </section>

        {/* Transactions */}
        <section aria-label="Transactions">
          <Suspense
            fallback={
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 h-64 animate-pulse" />
            }
          >
            <TransactionTable extraTransactions={extraTransactions} />
          </Suspense>
        </section>
      </div>

      {/* Add Expense Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Expense">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Amount (₹)"
            type="number"
            placeholder="e.g. 500"
            value={form.amount}
            onChange={(e) => handleChange('amount', e.target.value)}
            error={errors.amount}
            min="0"
            step="0.01"
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="category-select"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Category
            </label>
            <select
              id="category-select"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value as Category)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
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
            onChange={(e) => handleChange('date', e.target.value)}
            error={errors.date}
          />

          <Input
            label="Description"
            type="text"
            placeholder="e.g. Lunch at restaurant"
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            error={errors.description}
          />

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Transaction
            </Button>
          </div>
        </form>
      </Modal>
    </main>
  );
};
