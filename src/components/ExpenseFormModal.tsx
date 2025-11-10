import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Expense, ExpenseCategory } from '../types/expense';
import { useExpenseContext } from '../presentation/context/ExpenseContext';
import { useExpenseForm } from '../presentation/hooks/useExpenseForm';
import { CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '../constants/categories';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

interface ExpenseFormModalProps {
  visible: boolean;
  editingExpense: Expense | null;
  onClose: () => void;
}

export default function ExpenseFormModal({
  visible,
  editingExpense,
  onClose,
}: ExpenseFormModalProps) {
  const { addExpense, updateExpense } = useExpenseContext();
  const {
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
  } = useExpenseForm();

  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (editingExpense) {
      setFormData(
        editingExpense.amount.toString(),
        editingExpense.category,
        editingExpense.description,
        editingExpense.date
      );
    } else {
      resetForm();
    }
  }, [editingExpense, visible]);

  const handleSubmit = async () => {
    const validation = validateForm();
    if (!validation.valid) {
      Alert.alert('Error', validation.error);
      return;
    }

    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, {
          amount: parseFloat(amount),
          category,
          description: description.trim(),
          date,
        });
      } else {
        await addExpense(
          parseFloat(amount),
          category,
          description.trim(),
          date
        );
      }
      resetForm();
      onClose();
    } catch (error) {
      Alert.alert('Error', 'Failed to save expense');
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setDate(selectedDate.toISOString().split('T')[0]);
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {editingExpense ? 'Edit Expense' : 'Add Expense'}
            </Text>
            <TouchableOpacity onPress={handleClose}>
              <Text style={styles.modalClose}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.label}>Amount ($)</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              keyboardType="decimal-pad"
            />

            <Text style={styles.label}>Category</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoryScroll}
            >
              {CATEGORIES.map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryOption,
                    category === cat && {
                      backgroundColor: CATEGORY_COLORS[cat],
                    },
                  ]}
                  onPress={() => setCategory(cat)}
                >
                  <Text style={styles.categoryOptionIcon}>
                    {CATEGORY_ICONS[cat]}
                  </Text>
                  <Text
                    style={[
                      styles.categoryOptionText,
                      category === cat && styles.categoryOptionTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="e.g., Lunch at restaurant"
              multiline
              numberOfLines={3}
            />

            <Text style={styles.label}>Date</Text>
            <TouchableOpacity
              style={styles.datePickerButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.datePickerIcon}>📅</Text>
              <Text style={styles.datePickerText}>
                {new Date(date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={new Date(date)}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleDateChange}
                maximumDate={new Date()}
              />
            )}

            {Platform.OS === 'ios' && showDatePicker && (
              <TouchableOpacity
                style={styles.datePickerDone}
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={styles.datePickerDoneText}>Done</Text>
              </TouchableOpacity>
            )}

            <View style={styles.submitButton}>
              <TouchableOpacity onPress={handleSubmit} activeOpacity={0.8}>
                <LinearGradient
                  colors={colors.primary.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.submitButtonGradient}
                >
                  <Text style={styles.submitButtonText}>
                    {editingExpense ? '✓ Update Expense' : '+ Add Expense'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.background.primary,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    padding: spacing.xl,
    maxHeight: '90%',
    ...shadows.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingBottom: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  modalTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
  modalClose: {
    fontSize: 28,
    color: colors.text.secondary,
    width: 36,
    height: 36,
    textAlign: 'center',
    lineHeight: 36,
  },
  label: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    marginTop: spacing.base,
  },
  input: {
    backgroundColor: colors.background.secondary,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    borderWidth: 1.5,
    borderColor: colors.border.light,
    ...shadows.sm,
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  categoryScroll: {
    marginBottom: spacing.sm,
  },
  categoryOption: {
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.base,
    backgroundColor: colors.background.secondary,
    marginRight: spacing.sm,
    minWidth: 85,
    borderWidth: 2,
    borderColor: colors.border.light,
    ...shadows.sm,
  },
  categoryOptionIcon: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  categoryOptionText: {
    fontSize: typography.fontSize.xs,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.medium,
  },
  categoryOptionTextActive: {
    color: colors.text.inverse,
    fontWeight: typography.fontWeight.bold,
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    borderWidth: 1.5,
    borderColor: colors.border.light,
    ...shadows.sm,
  },
  datePickerIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  datePickerText: {
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    fontWeight: typography.fontWeight.medium,
  },
  datePickerDone: {
    backgroundColor: colors.primary.main,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
    ...shadows.md,
  },
  datePickerDoneText: {
    color: colors.text.inverse,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
  submitButton: {
    overflow: 'hidden',
    borderRadius: borderRadius.base,
    marginTop: spacing.xl,
    marginBottom: spacing.base,
    ...shadows.md,
  },
  submitButtonGradient: {
    // padding: spacing.lg,
    alignItems: 'center',
  },
  submitButtonText: {
    color: colors.text.inverse,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.5,
    paddingVertical: spacing.md,
  },
});
