import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ExpenseCategory } from '../../types/expense';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../constants/categories';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';

interface CategoryStatItemProps {
  category: ExpenseCategory;
  amount: number;
  total: number;
}

export default function CategoryStatItem({ category, amount, total }: CategoryStatItemProps) {
  const percentage = total > 0 ? (amount / total) * 100 : 0;
  const categoryColor = CATEGORY_COLORS[category];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.left}>
          <View style={[styles.iconContainer, { backgroundColor: categoryColor + '20' }]}>
            <Text style={styles.icon}>{CATEGORY_ICONS[category]}</Text>
          </View>
          <Text style={styles.category}>{category}</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={[styles.amount, { color: categoryColor }]}>${amount.toFixed(2)}</Text>
        </View>
      </View>
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${percentage}%`,
                backgroundColor: categoryColor,
              },
            ]}
          />
        </View>
        <Text style={styles.percentage}>{percentage.toFixed(1)}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    marginBottom: spacing.md,
    ...shadows.base,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 20,
  },
  category: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  amountContainer: {
    marginLeft: spacing.sm,
  },
  amount: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 10,
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.sm,
  },
  percentage: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    fontWeight: typography.fontWeight.semibold,
    minWidth: 45,
    textAlign: 'right',
  },
});
