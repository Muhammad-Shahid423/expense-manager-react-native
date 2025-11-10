import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Expense, ExpenseCategory } from '../../types/expense';
import { ExpenseRepository } from '../../data/repositories/ExpenseRepository';
import { ExpenseUseCases } from '../../domain/usecases/ExpenseUseCases';

interface ExpenseContextType {
  expenses: Expense[];
  filterCategory: ExpenseCategory | 'All';
  isLoading: boolean;
  error: string | null;
  setFilterCategory: (category: ExpenseCategory | 'All') => void;
  loadExpenses: () => Promise<void>;
  addExpense: (amount: number, category: ExpenseCategory, description: string, date: string) => Promise<void>;
  updateExpense: (id: string, updates: Partial<Expense>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  getFilteredExpenses: () => Expense[];
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

interface ExpenseProviderProps {
  children: ReactNode;
}

export const ExpenseProvider: React.FC<ExpenseProviderProps> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filterCategory, setFilterCategory] = useState<ExpenseCategory | 'All'>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize repository and use cases
  const repository = new ExpenseRepository();
  const useCases = new ExpenseUseCases(repository);

  const loadExpenses = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const loadedExpenses = await useCases.getAllExpenses();
      setExpenses(loadedExpenses);
    } catch (err) {
      setError('Failed to load expenses');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const addExpense = async (
    amount: number,
    category: ExpenseCategory,
    description: string,
    date: string
  ) => {
    setIsLoading(true);
    setError(null);
    try {
      await useCases.createExpense(amount, category, description, date);
      await loadExpenses();
    } catch (err) {
      setError('Failed to add expense');
      console.error(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateExpense = async (id: string, updates: Partial<Expense>) => {
    setIsLoading(true);
    setError(null);
    try {
      await useCases.updateExpense(id, updates);
      await loadExpenses();
    } catch (err) {
      setError('Failed to update expense');
      console.error(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteExpense = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await useCases.deleteExpense(id);
      await loadExpenses();
    } catch (err) {
      setError('Failed to delete expense');
      console.error(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getFilteredExpenses = (): Expense[] => {
    if (filterCategory === 'All') return expenses;
    return expenses.filter(exp => exp.category === filterCategory);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const value: ExpenseContextType = {
    expenses,
    filterCategory,
    isLoading,
    error,
    setFilterCategory,
    loadExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
    getFilteredExpenses,
  };

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
};

export const useExpenseContext = (): ExpenseContextType => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenseContext must be used within an ExpenseProvider');
  }
  return context;
};
