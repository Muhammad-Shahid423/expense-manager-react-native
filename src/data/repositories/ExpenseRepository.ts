import { Expense } from '../../types/expense';
import { storageService } from '../../utils/storage';

export interface IExpenseRepository {
  getAll(): Promise<Expense[]>;
  getById(id: string): Promise<Expense | null>;
  add(expense: Expense): Promise<void>;
  update(id: string, expense: Partial<Expense>): Promise<void>;
  delete(id: string): Promise<void>;
  clearAll(): Promise<void>;
}

export class ExpenseRepository implements IExpenseRepository {
  async getAll(): Promise<Expense[]> {
    return await storageService.loadExpenses();
  }

  async getById(id: string): Promise<Expense | null> {
    const expenses = await this.getAll();
    return expenses.find(exp => exp.id === id) || null;
  }

  async add(expense: Expense): Promise<void> {
    await storageService.addExpense(expense);
  }

  async update(id: string, expense: Partial<Expense>): Promise<void> {
    await storageService.updateExpense(id, expense);
  }

  async delete(id: string): Promise<void> {
    await storageService.deleteExpense(id);
  }

  async clearAll(): Promise<void> {
    await storageService.clearAllExpenses();
  }
}
