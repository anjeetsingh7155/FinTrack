export type Category =
  | 'Food & Dining'
  | 'Shopping'
  | 'Bills & Utilities'
  | 'Transportation'
  | 'Entertainment'
  | 'Health & Fitness'
  | 'Housing'
  | 'Others';

export const CATEGORIES: Category[] = [
  'Food & Dining',
  'Shopping',
  'Bills & Utilities',
  'Transportation',
  'Entertainment',
  'Health & Fitness',
  'Housing',
  'Others',
];

export interface AddExpenseForm {
  title: string;
  amount: string;
  category: Category;
  date: string;
  notes: string;
}
