import { ExpenseCategory } from '../types/expense';

export const CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Bills',
  'Education',
  'Travel',
  'Other',
];

// Professional color palette with better contrast and accessibility
export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#EF4444',        // Red - vibrant and appetizing
  Transport: '#06B6D4',   // Cyan - movement and travel
  Shopping: '#EC4899',    // Pink - fun and retail
  Entertainment: '#8B5CF6', // Purple - creative and fun
  Healthcare: '#10B981',  // Green - health and wellness
  Bills: '#F59E0B',       // Amber - attention and importance
  Education: '#3B82F6',   // Blue - trust and knowledge
  Travel: '#14B8A6',      // Teal - adventure and exploration
  Other: '#6B7280',       // Gray - neutral and versatile
};

export const CATEGORY_ICONS: Record<ExpenseCategory, string> = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Entertainment: '🎬',
  Healthcare: '🏥',
  Bills: '📄',
  Education: '📚',
  Travel: '✈️',
  Other: '💰',
};
