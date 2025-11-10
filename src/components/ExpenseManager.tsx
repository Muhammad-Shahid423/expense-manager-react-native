import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { Expense, ExpenseCategory } from '../types/expense';
import { useExpenseContext } from '../presentation/context/ExpenseContext';
import { useExpenseStats } from '../presentation/hooks/useExpenseStats';
import TotalCard from './widgets/TotalCard';
import CategoryFilter from './widgets/CategoryFilter';
import ExpenseItem from './widgets/ExpenseItem';
import EmptyState from './widgets/EmptyState';
import FloatingActionButton from './widgets/FloatingActionButton';
import SummaryCard from './widgets/SummaryCard';
import CategoryStatItem from './widgets/CategoryStatItem';
import ExpenseFormModal from './ExpenseFormModal';
import TabBar from './widgets/TabBar';
import Header from './widgets/Header';

export default function ExpenseManager() {
  const {
    filterCategory,
    setFilterCategory,
    deleteExpense,
    getFilteredExpenses,
  } = useExpenseContext();

  const [activeTab, setActiveTab] = useState<'list' | 'stats'>('list');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const filteredExpenses = getFilteredExpenses();
  const stats = useExpenseStats(filteredExpenses);

  const handleDeleteExpense = (id: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteExpense(id),
        },
      ]
    );
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setEditingExpense(null);
  };

  const renderListTab = () => (
    <ScrollView 
      style={styles.tabContent}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <TotalCard total={stats.total} count={stats.count} />
      <CategoryFilter selected={filterCategory} onSelect={setFilterCategory} />
      {filteredExpenses.length === 0 ? (
        <EmptyState
          icon="💸"
          title="No expenses yet"
          subtitle="Tap the + button to add one"
        />
      ) : (
        <View style={styles.listContainer}>
          {filteredExpenses.map((item) => (
            <ExpenseItem
              key={item.id}
              expense={item}
              onPress={() => handleEditExpense(item)}
              onLongPress={() => handleDeleteExpense(item.id)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );

  const renderStatsTab = () => {
    const sortedCategories = Object.entries(stats.byCategory)
      .filter(([_, amount]) => amount > 0)
      .sort(([_, a], [__, b]) => b - a);

    return (
      <ScrollView style={styles.tabContent} contentContainerStyle={styles.statsContent}>
        <SummaryCard
          total={stats.total}
          count={stats.count}
          averagePerDay={stats.averagePerDay}
        />
        <Text style={styles.statsHeader}>Spending by Category</Text>
        {sortedCategories.length === 0 ? (
          <EmptyState icon="📊" title="No data to display" />
        ) : (
          sortedCategories.map(([category, amount]) => (
            <CategoryStatItem
              key={category}
              category={category as ExpenseCategory}
              amount={amount}
              total={stats.total}
            />
          ))
        )}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="💰 Expense Manager" />
      <TabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={[
          { key: 'list', label: 'Expenses' },
          { key: 'stats', label: 'Statistics' },
        ]}
      />
      {activeTab === 'list' ? renderListTab() : renderStatsTab()}
      <FloatingActionButton onPress={() => setIsModalVisible(true)} />
      <ExpenseFormModal
        visible={isModalVisible}
        editingExpense={editingExpense}
        onClose={handleCloseModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  tabContent: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  listContainer: {
    padding: 16,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  statsContent: {
    padding: 16,
    paddingBottom: 100,
  },
  statsHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
    letterSpacing: 0.3,
  },
});
