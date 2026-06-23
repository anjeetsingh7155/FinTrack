import React, { memo, useState, useMemo } from 'react';
import { Search, ChevronDown, Download, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import type { Transaction, Category } from '../../types/finance';
import { transactions as defaultTransactions, categoryColors } from '../../data/mockData';

const transactionIcons: Record<string, string> = {
  'Netflix Subscription': '🎬',
  'Swiggy Order': '🍜',
  'Uber Ride': '🚗',
  'Salary Credit': '💰',
  'Electricity Bill': '⚡',
};

const ALL_CATEGORIES: Category[] = [
  'Food & Dining',
  'Shopping',
  'Bills & Utilities',
  'Travel',
  'Entertainment',
  'Income',
  'Others',
];

interface TransactionTableProps {
  extraTransactions?: Transaction[];
}

export const TransactionTable: React.FC<TransactionTableProps> = memo(
  ({ extraTransactions = [] }) => {
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string>('All Categories');

    const allTransactions = useMemo(
      () => [...defaultTransactions, ...extraTransactions],
      [extraTransactions]
    );

    const filtered = useMemo(() => {
      return allTransactions.filter((t) => {
        const matchSearch =
          t.description.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase());
        const matchCategory =
          categoryFilter === 'All Categories' || t.category === categoryFilter;
        return matchSearch && matchCategory;
      });
    }, [allTransactions, search, categoryFilter]);

    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-semibold text-slate-800 dark:text-white text-sm mr-auto">
            Recent Transactions
          </h3>

          {/* Search */}
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="search"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search transactions"
              className="pl-8 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-48"
            />
          </div>

          {/* Category filter */}
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="appearance-none pl-3 pr-8 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>All Categories</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Download */}
          <button
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Download transactions"
          >
            <Download size={16} />
          </button>
        </div>

        {/* Table — desktop */}
        <div className="overflow-x-auto">
          <table className="w-full hidden md:table" aria-label="Transactions">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {['Date', 'Description', 'Category', 'Type', 'Amount'].map((col) => (
                  <th
                    key={col}
                    className="px-5 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center">
                    <p className="text-sm text-slate-400">No transactions match your search.</p>
                    <p className="text-xs text-slate-300 dark:text-slate-600 mt-1">
                      Try a different keyword or category filter.
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((t) => <TransactionRow key={t.id} transaction={t} />)
              )}
            </tbody>
          </table>

          {/* Mobile list */}
          <ul className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <li className="px-5 py-10 text-center">
                <p className="text-sm text-slate-400">No transactions found.</p>
              </li>
            ) : (
              filtered.map((t) => (
                <li key={t.id} className="flex items-center gap-3 px-4 py-3.5">
                  <span className="text-xl w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
                    {transactionIcons[t.description] ?? '💳'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                      {t.description}
                    </p>
                    <p className="text-xs text-slate-400">{t.date}</p>
                  </div>
                  <span
                    className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}
                  >
                    {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800">
          <button className="flex items-center gap-1.5 text-sm text-primary-600 dark:text-primary-400 font-medium hover:gap-2.5 transition-all">
            View all transactions <ArrowRight size={15} />
          </button>
        </div>
      </div>
    );
  }
);

TransactionTable.displayName = 'TransactionTable';

const TransactionRow: React.FC<{ transaction: Transaction }> = ({ transaction: t }) => (
  <tr className="border-b border-slate-50 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
    <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
      {t.date}
    </td>
    <td className="px-5 py-3.5">
      <div className="flex items-center gap-2.5">
        <span className="text-base w-8 h-8 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
          {transactionIcons[t.description] ?? '💳'}
        </span>
        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {t.description}
        </span>
      </div>
    </td>
    <td className="px-5 py-3.5">
      <span
        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors[t.category] ?? categoryColors['Others']}`}
      >
        {t.category}
      </span>
    </td>
    <td className="px-5 py-3.5">
      <div className="flex items-center gap-1.5">
        {t.type === 'income' ? (
          <TrendingUp size={13} className="text-emerald-500" />
        ) : (
          <TrendingDown size={13} className="text-rose-500" />
        )}
        <span
          className={`text-xs font-medium capitalize ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}`}
        >
          {t.type === 'income' ? 'Income' : 'Expense'}
        </span>
      </div>
    </td>
    <td className="px-5 py-3.5 text-right">
      <span
        className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}
      >
        {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
      </span>
    </td>
  </tr>
);
