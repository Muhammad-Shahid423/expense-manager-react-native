import { Expense, ExpenseCategory, ExpenseStats } from '../../types/expense';
import { IExpenseRepository } from '../../data/repositories/ExpenseRepository';

export class ExpenseUseCases {
  constructor(private repository: IExpenseRepository) {}

  async getAllExpenses(): Promise<Expense[]> {
    return await this.repository.getAll();
  }

  async getExpenseById(id: string): Promise<Expense | null> {
    return await this.repository.getById(id);
  }

  async createExpense(
    amount: number,
    category: ExpenseCategory,
    description: string,
    date: string
  ): Promise<void> {
    const expense: Expense = {
      id: Date.now().toString(),
      amount,
      category,
      description,
      date,
      createdAt: new Date().toISOString(),
    };
    await this.repository.add(expense);
  }

  async updateExpense(
    id: string,
    updates: Partial<Expense>
  ): Promise<void> {
    await this.repository.update(id, updates);
  }

  async deleteExpense(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async filterExpensesByCategory(
    expenses: Expense[],
    category: ExpenseCategory | 'All'
  ): Promise<Expense[]> {
    if (category === 'All') return expenses;
    return expenses.filter(exp => exp.category === category);
  }

  calculateStatistics(expenses: Expense[]): ExpenseStats {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    
    const byCategory: Record<ExpenseCategory, number> = {
      Food: 0,
      Transport: 0,
      Shopping: 0,
      Entertainment: 0,
      Healthcare: 0,
      Bills: 0,
      Education: 0,
      Travel: 0,
      Other: 0,
    };

    expenses.forEach(exp => {
      byCategory[exp.category] += exp.amount;
    });

    const uniqueDays = new Set(expenses.map(exp => exp.date)).size;
    const averagePerDay = uniqueDays > 0 ? total / uniqueDays : 0;

    return {
      total,
      byCategory,
      count: expenses.length,
      averagePerDay,
    };
  }

  sortExpensesByDate(expenses: Expense[], ascending: boolean = false): Expense[] {
    return [...expenses].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return ascending ? dateA - dateB : dateB - dateA;
    });
  }

  sortExpensesByAmount(expenses: Expense[], ascending: boolean = false): Expense[] {
    return [...expenses].sort((a, b) => 
      ascending ? a.amount - b.amount : b.amount - a.amount
    );
  }

  validateExpense(amount: string, description: string): { valid: boolean; error?: string } {
    if (!amount || parseFloat(amount) <= 0) {
      return { valid: false, error: 'Please enter a valid amount' };
    }
    if (!description.trim()) {
      return { valid: false, error: 'Please enter a description' };
    }
    return { valid: true };
  }
}
