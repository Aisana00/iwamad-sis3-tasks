import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';

function goBackToList() {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  function handleSave() {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      setError('Please enter a title. An empty task cannot be saved.');
      return;
    }
    addTask(trimmed, notes.trim());
    goBackToList();
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            setError('');
          }}
          placeholder="What do you need to do?"
          maxLength={80}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />
        {error.length > 0 && <Text style={styles.error}>{error}</Text>}

        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          style={[styles.input, styles.notes]}
          value={notes}
          onChangeText={setNotes}
          placeholder="Details"
          maxLength={200}
          multiline
        />

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [styles.saveButton, pressed && styles.saveButtonPressed]}
        >
          <Text style={styles.saveText}>Save task</Text>
        </Pressable>

        <Pressable
          onPress={goBackToList}
          style={({ pressed }) => [styles.cancelButton, pressed && styles.cancelButtonPressed]}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20, gap: 10 },
  label: { fontSize: 16, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  notes: { minHeight: 90, textAlignVertical: 'top' },
  error: { fontSize: 14, color: '#b91c1c' },
  saveButton: {
    minHeight: 44,
    marginTop: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  saveButtonPressed: { backgroundColor: '#1d4ed8' },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cancelButton: {
    minHeight: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e5e7eb',
  },
  cancelButtonPressed: { backgroundColor: '#d1d5db' },
  cancelText: { fontSize: 16, fontWeight: '600', color: '#111' },
});