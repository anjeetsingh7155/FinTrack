import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Trash2,
  Edit2,
  Calendar,
  IndianRupee,
  RefreshCw,
  Plus,
  AlertCircle,
  Tag,
  FileText,
} from 'lucide-react';
import { expenseApi, BackendExpense, CreateExpensePayload } from '../services/api';
import { CATEGORIES, Category } from '../types/finance';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';

export const ExpenseHistory: React.FC<{ onOpenAddModal: () => void }> = ({ onOpenAddModal }) => {
  const [expenses, setExpenses] = useState<BackendExpense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');

  // Edit Modal State
  const [editingExpense, setEditingExpense] = useState<BackendExpense | null>(null);
  const [editForm, setEditForm] = useState<CreateExpensePayload>({
    title: '',
    amount: 0,
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await expenseApi.getExpenses({
        search: searchTerm,
        category: selectedCategory === 'All' ? undefined : selectedCategory,
      });
      setExpenses(data);
    } catch (err: any) {
      console.error('Error fetching expenses:', err);
      setError('Failed to load expense history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchExpenses();
  };

  const handleOpenEdit = (expense: BackendExpense) => {
    setEditingExpense(expense);
    setEditForm({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: new Date(expense.date).toISOString().split('T')[0],
      notes: expense.notes || '',
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExpense) return;

    try {
      setSaving(true);
      const updated = await expenseApi.updateExpense(editingExpense._id, editForm);
      setExpenses((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      setEditingExpense(null);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update expense');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this expense entry?')) return;

    try {
      setDeletingId(id);
      await expenseApi.deleteExpense(id);
      setExpenses((prev) => prev.filter((item) => item._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete expense');
    } finally {
      setDeletingId(null);
    }
  };

  // Process & Sort Expenses locally
  const processedExpenses = [...expenses]
    .filter((exp) => {
      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase();
      return (
        exp.title.toLowerCase().includes(term) ||
        (exp.notes && exp.notes.toLowerCase().includes(term))
      );
    })
    .sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'date-asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      if (sortBy === 'amount-asc') return a.amount - b.amount;
      return 0;
    });

  const totalFilteredAmount = processedExpenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <main className="flex-1 overflow-y-auto pb-20 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Expense History</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Search, filter, and review all your recorded transactions.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={fetchExpenses} size="sm" title="Refresh">
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
            <Button onClick={onOpenAddModal} size="sm">
              <Plus size={16} />
              <span>Add Expense</span>
            </Button>
          </div>
        </div>

        {/* Filter Bar Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 md:p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm space-y-4">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-5 relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search title or notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            {/* Category Select */}
            <div className="sm:col-span-4 flex items-center gap-2">
              <Filter size={16} className="text-slate-400 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="sm:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
              >
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="amount-desc">Highest Amount</option>
                <option value="amount-asc">Lowest Amount</option>
              </select>
            </div>
          </form>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50 text-xs text-slate-500 dark:text-slate-400">
            <span>
              Showing <strong className="text-slate-800 dark:text-slate-200">{processedExpenses.length}</strong> transactions
            </span>
            <span>
              Total Filtered: <strong className="text-teal-600 dark:text-teal-400 text-sm">₹{totalFilteredAmount.toLocaleString('en-IN')}</strong>
            </span>
          </div>
        </div>

        {/* Expense List */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-20 bg-white dark:bg-slate-800 rounded-2xl animate-pulse border border-slate-100 dark:border-slate-700/50"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
            <AlertCircle size={36} className="mx-auto text-rose-500 mb-2" />
            <p className="text-slate-700 dark:text-slate-300 font-medium">{error}</p>
            <Button variant="secondary" onClick={fetchExpenses} className="mt-4">
              Try Again
            </Button>
          </div>
        ) : processedExpenses.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
            <Tag size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
            <h3 className="text-base font-semibold text-slate-700 dark:text-slate-300">No expenses found</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm mx-auto">
              No expense records match your active search and category filters.
            </p>
            <Button onClick={onOpenAddModal} className="mt-4">
              <Plus size={16} />
              <span>Add New Expense</span>
            </Button>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {processedExpenses.map((expense) => (
                <div
                  key={expense._id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                      <IndianRupee size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {expense.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1 flex-wrap">
                        <span className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md font-medium text-[11px]">
                          <Tag size={12} />
                          {expense.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(expense.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      {expense.notes && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1">
                          <FileText size={12} />
                          <span>{expense.notes}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 dark:border-slate-700">
                    <span className="text-base font-bold text-rose-600 dark:text-rose-400">
                      -₹{expense.amount.toLocaleString('en-IN')}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(expense)}
                        className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                        title="Edit expense"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(expense._id)}
                        disabled={deletingId === expense._id}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                        title="Delete expense"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Edit Expense Modal */}
      {editingExpense && (
        <Modal isOpen={!!editingExpense} onClose={() => setEditingExpense(null)} title="Edit Expense">
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <Input
              label="Title"
              type="text"
              placeholder="Expense title"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              required
            />

            <Input
              label="Amount (₹)"
              type="number"
              min="0"
              step="0.01"
              value={editForm.amount}
              onChange={(e) => setEditForm({ ...editForm, amount: Number(e.target.value) })}
              required
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Category
              </label>
              <select
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value as Category })}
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
              value={editForm.date}
              onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
              required
            />

            <Input
              label="Notes (Optional)"
              type="text"
              placeholder="Additional details..."
              value={editForm.notes}
              onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
            />

            <div className="flex gap-3 pt-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setEditingExpense(null)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saving} className="flex-1">
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </main>
  );
};
