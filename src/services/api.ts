import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface ProfileResponse {
  user: AuthUser;
  stats: {
    totalExpensesCount: number;
    totalAmountSpent: number;
  };
}

export interface BackendExpense {
  _id: string;
  userId: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpensePayload {
  title: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
}

export interface ExpenseFilters {
  search?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
}

export const authApi = {
  login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/login', credentials);
    return res.data;
  },

  register: async (userData: { name: string; email: string; password: string }): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/register', userData);
    return res.data;
  },
};

export const expenseApi = {
  getExpenses: async (filters?: ExpenseFilters): Promise<BackendExpense[]> => {
    const res = await api.get<BackendExpense[]>('/expenses', { params: filters });
    return res.data;
  },

  createExpense: async (payload: CreateExpensePayload): Promise<BackendExpense> => {
    const res = await api.post<BackendExpense>('/expenses', payload);
    return res.data;
  },

  updateExpense: async (id: string, payload: Partial<CreateExpensePayload>): Promise<BackendExpense> => {
    const res = await api.put<BackendExpense>(`/expenses/${id}`, payload);
    return res.data;
  },

  deleteExpense: async (id: string): Promise<{ message: string; id: string }> => {
    const res = await api.delete<{ message: string; id: string }>(`/expenses/${id}`);
    return res.data;
  },
};

export const profileApi = {
  getProfile: async (): Promise<ProfileResponse> => {
    const res = await api.get<ProfileResponse>('/profile');
    return res.data;
  },

  updateProfile: async (data: {
    name?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }): Promise<{ message: string; user: AuthUser }> => {
    const res = await api.put<{ message: string; user: AuthUser }>('/profile', data);
    return res.data;
  },
};

export default api;
