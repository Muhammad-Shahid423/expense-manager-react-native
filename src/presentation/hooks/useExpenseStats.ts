import { useMemo } from 'react';
import { Expense, ExpenseStats } from '../../types/expense';
import { ExpenseRepository } from '../../data/repositories/ExpenseRepository';
import { ExpenseUseCases } from '../../domain/usecases/ExpenseUseCases';

export const useExpenseStats = (expenses: Expense[]): ExpenseStats => {
  const repository = new ExpenseRepository();
  const useCases = new ExpenseUseCases(repository);

  const stats = useMemo(() => {
    return useCases.calculateStatistics(expenses);
  }, [expenses]);

  return stats;
};
