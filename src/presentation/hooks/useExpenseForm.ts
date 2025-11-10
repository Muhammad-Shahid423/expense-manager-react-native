import { useState } from 'react';
import { ExpenseCategory } from '../../types/expense';
import { ExpenseRepository } from '../../data/repositories/ExpenseRepository';
import { ExpenseUseCases } from '../../domain/usecases/ExpenseUseCases';

export const useExpenseForm = () => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Food');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const repository = new ExpenseRepository();
  const useCases = new ExpenseUseCases(repository);

  const resetForm = () => {
    setAmount('');
    setCategory('Food');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  const validateForm = (): { valid: boolean; error?: string } => {
    return useCases.validateExpense(amount, description);
  };

  const setFormData = (
    expenseAmount: string,
    expenseCategory: ExpenseCategory,
    expenseDescription: string,
    expenseDate: string
  ) => {
    setAmount(expenseAmount);
    setCategory(expenseCategory);
    setDescription(expenseDescription);
    setDate(expenseDate);
  };

  return {
    amount,
    category,
    description,
    date,
    setAmount,
    setCategory,
    setDescription,
    setDate,
    resetForm,
    validateForm,
    setFormData,
  };
};
