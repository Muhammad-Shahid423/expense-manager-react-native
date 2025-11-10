import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { ExpenseCategory } from '../../types/expense';
import { CATEGORIES, CATEGORY_ICONS } from '../../constants/categories';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';

interface CategoryFilterProps {
  selected: ExpenseCategory | 'All';
  onSelect: (category: ExpenseCategory | 'All') => void;
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <TouchableOpacity
        style={[styles.chip, selected === 'All' && styles.chipActive]}
        onPress={() => onSelect('All')}
        activeOpacity={0.7}
      >
        <Text style={[styles.text, selected === 'All' && styles.textActive]}>
          ✨ All
        </Text>
      </TouchableOpacity>
      {CATEGORIES.map(cat => {
        const isActive = selected === cat;
        return (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onSelect(cat)}
            activeOpacity={0.7}
          >
            <Text style={styles.icon}>{CATEGORY_ICONS[cat]}</Text>
            <Text style={[styles.text, isActive && styles.textActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.base,
    marginTop: spacing.base,
  },
  contentContainer: {
    paddingVertical: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.border.main,
    ...shadows.sm,
  },
  chipActive: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
    ...shadows.md,
  },
  icon: {
    marginRight: spacing.xs,
    fontSize: 16,
  },
  text: {
    fontSize: typography.fontSize.sm,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.medium,
  },
  textActive: {
    color: colors.text.inverse,
    fontWeight: typography.fontWeight.bold,
  },
});
