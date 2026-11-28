import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import TaskRow from '../src/components/TaskRow';
import { useTasks } from '../src/context/TasksContext';

export default function TaskListScreen() {
  const { tasks, deleteTask, toggleDone } = useTasks();

  return (
    <FlatList
      style={styles.screen}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.list}
      data={tasks}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={
        <View>
          <Pressable
            onPress={() => router.push('/new')}
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          >
            <Text style={styles.addButtonText}>+ New task</Text>
          </Pressable>
          <Text style={styles.hint}>
            Swipe a task left to delete it. Long-press a task to mark it done.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <TaskRow
          task={item}
          onPress={() => router.push(`/tasks/${item.id}`)}
          onDelete={() => deleteTask(item.id)}
          onToggleDone={() => toggleDone(item.id)}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>No tasks yet. Tap "+ New task" to add one.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f5f5' },
  addButton: {
    minHeight: 44,
    margin: 16,
    marginBottom: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  addButtonPressed: { backgroundColor: '#1d4ed8' },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  hint: { fontSize: 14, color: '#555', marginHorizontal: 16, marginBottom: 4 },
  list: { paddingBottom: 24 },
  empty: { fontSize: 16, color: '#777', textAlign: 'center', marginTop: 40, paddingHorizontal: 24 },
});