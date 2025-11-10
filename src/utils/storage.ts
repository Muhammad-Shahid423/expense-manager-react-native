import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense } from '../types/expense';

const EXPENSES_KEY = '@expenses';

export const storageService = {
  async saveExpenses(expenses: Expense[]): Promise<void> {
    try {
      await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses:', error);
      throw error;
    }
  },

  async loadExpenses(): Promise<Expense[]> {
    try {
      const data = await AsyncStorage.getItem(EXPENSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading expenses:', error);
      return [];
    }
  },

  async addExpense(expense: Expense): Promise<void> {
    const expenses = await this.loadExpenses();
    expenses.unshift(expense);
    await this.saveExpenses(expenses);
  },

  async updateExpense(id: string, updatedExpense: Partial<Expense>): Promise<void> {
    const expenses = await this.loadExpenses();
    const index = expenses.findIndex(exp => exp.id === id);
    if (index !== -1) {
      expenses[index] = { ...expenses[index], ...updatedExpense };
      await this.saveExpenses(expenses);
    }
  },

  async deleteExpense(id: string): Promise<void> {
    const expenses = await this.loadExpenses();
    const filtered = expenses.filter(exp => exp.id !== id);
    await this.saveExpenses(filtered);
  },

  async clearAllExpenses(): Promise<void> {
    try {
      await AsyncStorage.removeItem(EXPENSES_KEY);
    } catch (error) {
      console.error('Error clearing expenses:', error);
      throw error;
    }
  },
};
