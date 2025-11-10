import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Expense } from '../../types/expense';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../constants/categories';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';

interface ExpenseItemProps {
  expense: Expense;
  onPress: () => void;
  onLongPress: () => void;
}

export default function ExpenseItem({ expense, onPress, onLongPress }: ExpenseItemProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <View style={styles.left}>
        <View style={[styles.categoryIcon, { backgroundColor: CATEGORY_COLORS[expense.category] }]}>
          <Text style={styles.categoryIconText}>{CATEGORY_ICONS[expense.category]}</Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.description} numberOfLines={1}>
            {expense.description}
          </Text>
          <View style={styles.metaRow}>
            <View style={[styles.categoryBadge, { backgroundColor: CATEGORY_COLORS[expense.category] + '20' }]}>
              <Text style={[styles.category, { color: CATEGORY_COLORS[expense.category] }]}>
                {expense.category}
              </Text>
            </View>
          </View>
          <Text style={styles.date}>{new Date(expense.date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>${expense.amount.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.base,
    marginBottom: spacing.md,
    ...shadows.md,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.base,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  categoryIconText: {
    fontSize: 28,
  },
  details: {
    flex: 1,
    gap: spacing.xs,
  },
  description: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    // marginBottom: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  category: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  date: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
    fontWeight: typography.fontWeight.medium,
  },
  right: {
    marginLeft: spacing.sm,
  },
  amount: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary.main,
  },
});
