import { Pressable, StyleSheet, Text } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
import type { Task } from '../data/tasks';

type Props = {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
  onToggleDone: () => void;
};

export default function TaskRow({ task, onPress, onDelete, onToggleDone }: Props) {
  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
      <Swipeable
        friction={2}
        rightThreshold={60}
        renderRightActions={(_progress, _translation, swipeable) => (
          <Pressable
            onPress={() => {
              swipeable.close();
              onDelete();
            }}
            style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
          >
            <Text style={styles.actionText}>Delete</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={onPress}
          onLongPress={onToggleDone}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <Text style={[styles.title, task.done && styles.titleDone]}>
            {task.done ? '✓ ' : ''}
            {task.title}
          </Text>
          {task.notes.length > 0 && <Text style={styles.notes}>{task.notes}</Text>}
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 44,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  cardPressed: { backgroundColor: '#e0ecff', borderColor: '#2563eb' },
  title: { fontSize: 17, fontWeight: '600' },
  titleDone: { color: '#16a34a', textDecorationLine: 'line-through' },
  notes: { fontSize: 14, color: '#555', marginTop: 4 },
  action: {
    minHeight: 44,
    width: 96,
    marginVertical: 6,
    marginRight: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc2626',
  },
  actionPressed: { backgroundColor: '#b91c1c' },
  actionText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});