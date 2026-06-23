import type { Transaction, ExpenseDataPoint, CategoryDataPoint, StatCard } from '../types/finance';

export const statCards: StatCard[] = [
  {
    id: 'balance',
    label: 'Total Balance',
    value: '₹1,24,500',
    trend: 12.5,
    trendLabel: 'from last month',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30',
    iconColor: 'text-violet-600 dark:text-violet-400',
  },
  {
    id: 'income',
    label: 'Monthly Income',
    value: '₹45,000',
    trend: 5.2,
    trendLabel: 'from last month',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'expenses',
    label: 'Monthly Expenses',
    value: '₹24,350',
    trend: -3.1,
    trendLabel: 'from last month',
    iconBg: 'bg-rose-100 dark:bg-rose-900/30',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
  {
    id: 'savings',
    label: 'Savings Rate',
    value: '32.5%',
    trend: 8.5,
    trendLabel: 'from last month',
    iconBg: 'bg-sky-100 dark:bg-sky-900/30',
    iconColor: 'text-sky-600 dark:text-sky-400',
  },
];

export const expenseData: ExpenseDataPoint[] = [
  { month: 'Jan', amount: 21000 },
  { month: 'Feb', amount: 25000 },
  { month: 'Mar', amount: 34000 },
  { month: 'Apr', amount: 26000 },
  { month: 'May', amount: 21000 },
  { month: 'Jun', amount: 19000 },
  { month: 'Jul', amount: 24350 },
];

export const categoryData: CategoryDataPoint[] = [
  { name: 'Food & Dining', value: 35, color: '#6C63FF' },
  { name: 'Shopping', value: 25, color: '#22C55E' },
  { name: 'Bills & Utilities', value: 20, color: '#F59E0B' },
  { name: 'Travel', value: 12, color: '#3B82F6' },
  { name: 'Others', value: 8, color: '#94A3B8' },
];

export const transactions: Transaction[] = [
  {
    id: '1',
    date: 'May 20, 2024',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    type: 'expense',
    amount: 499,
  },
  {
    id: '2',
    date: 'May 20, 2024',
    description: 'Swiggy Order',
    category: 'Food & Dining',
    type: 'expense',
    amount: 850,
  },
  {
    id: '3',
    date: 'May 19, 2024',
    description: 'Uber Ride',
    category: 'Travel',
    type: 'expense',
    amount: 250,
  },
  {
    id: '4',
    date: 'May 19, 2024',
    description: 'Salary Credit',
    category: 'Income',
    type: 'income',
    amount: 45000,
  },
  {
    id: '5',
    date: 'May 18, 2024',
    description: 'Electricity Bill',
    category: 'Bills & Utilities',
    type: 'expense',
    amount: 1200,
  },
];

export const categoryColors: Record<string, string> = {
  'Food & Dining': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Shopping: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  'Bills & Utilities': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Travel: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  Entertainment: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  Income: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Others: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
};
