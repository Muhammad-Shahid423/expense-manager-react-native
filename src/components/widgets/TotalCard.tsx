import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';

interface TotalCardProps {
  total: number;
  count: number;
}

export default function TotalCard({ total, count }: TotalCardProps) {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={colors.primary.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>💰</Text>
        </View>
        <Text style={styles.label}>Total Expenses</Text>
        <Text style={styles.amount}>${total.toFixed(2)}</Text>
        {/* <View style={styles.countContainer}>
          <View style={styles.badge}>
            <Text style={styles.count}>{count} transactions</Text>
          </View>
        </View> */}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.lg,
    ...shadows.xl,
  },
  container: {
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.base,
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 28,
  },
  label: {
    fontSize: typography.fontSize.base,
    color: colors.text.inverse,
    opacity: 0.9,
    fontWeight: typography.fontWeight.medium,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  amount: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.extrabold,
    color: colors.text.inverse,
    marginTop: spacing.sm,
    marginBottom: spacing.base,
    letterSpacing: -1,
  },
  countContainer: {
    marginTop: spacing.xs,
  },
  badge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  count: {
    fontSize: typography.fontSize.sm,
    color: colors.text.inverse,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: 0.3,
  },
});
