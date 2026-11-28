import { createContext, ReactNode, useContext, useRef, useState } from 'react';
import { initialTasks, Task } from '../data/tasks';

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string, notes: string) => void;
  deleteTask: (id: number) => void;
  toggleDone: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

type Props = {
  children: ReactNode;
};

export function TasksProvider({ children }: Props) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const nextId = useRef(Math.max(...initialTasks.map((t) => t.id)) + 1);

  function addTask(title: string, notes: string) {
    const newTask: Task = { id: nextId.current, title, notes, done: false };
    nextId.current += 1;
    setTasks((current) => [newTask, ...current]);
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((t) => t.id !== id));
  }

  function toggleDone(id: number) {
    setTasks((current) =>
      current.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask, toggleDone }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const value = useContext(TasksContext);
  if (value === null) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return value;
}