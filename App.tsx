import React from 'react';
import {StatusBar, StyleSheet, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import ExpenseManager from './src/components/ExpenseManager';
import {ExpenseProvider} from './src/presentation/context/ExpenseContext';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <ExpenseProvider>
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
          <StatusBar barStyle="light-content" backgroundColor="#8B5CF6" />
          <ExpenseManager />
        </SafeAreaView>
      </ExpenseProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B5CF6',
  },
});

export default App;