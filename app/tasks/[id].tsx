import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';

function goBackToList() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask, toggleDone } = useTasks();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return (
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.screen}
        contentContainerStyle={styles.container}
      >
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.title}>Task not found</Text>
        <Text style={styles.text}>No task with id {id}.</Text>
        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Back to tasks</Text>
        </Pressable>
      </ScrollView>
    );
  }

  const taskId = task.id;

  function handleDelete() {
    goBackToList();
    deleteTask(taskId);
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Stack.Screen options={{ title: task.title }} />
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.text}>Status: {task.done ? 'Done' : 'Open'}</Text>
      <Text style={styles.text}>{task.notes.length > 0 ? task.notes : 'No notes.'}</Text>

      <Pressable
        onPress={() => toggleDone(taskId)}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>{task.done ? 'Mark as open' : 'Mark as done'}</Text>
      </Pressable>

      <Pressable
        onPress={handleDelete}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deleteButtonPressed]}
      >
        <Text style={styles.buttonText}>Delete task</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20, gap: 10 },
  title: { fontSize: 24, fontWeight: 'bold' },
  text: { fontSize: 16, color: '#333' },
  button: {
    minHeight: 44,
    marginTop: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  buttonPressed: { backgroundColor: '#1d4ed8' },
  deleteButton: {
    minHeight: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc2626',
  },
  deleteButtonPressed: { backgroundColor: '#b91c1c' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});