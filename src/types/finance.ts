export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food & Dining'
  | 'Shopping'
  | 'Bills & Utilities'
  | 'Travel'
  | 'Entertainment'
  | 'Income'
  | 'Others';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: Category;
  type: TransactionType;
  amount: number;
  icon?: string;
}

export interface StatCard {
  id: string;
  label: string;
  value: string;
  trend: number;
  trendLabel: string;
  iconBg: string;
  iconColor: string;
}

export interface ExpenseDataPoint {
  month: string;
  amount: number;
}

export interface CategoryDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface AddExpenseForm {
  amount: string;
  category: Category;
  date: string;
  description: string;
}
