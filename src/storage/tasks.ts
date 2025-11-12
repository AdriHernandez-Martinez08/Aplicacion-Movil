import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import { Task } from '../types/task';

const KEY = 'TASKS_V1';

export async function getTasks(): Promise<Task[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Task[];
  } catch (e) {
    console.warn('getTasks error', e);
    return [];
  }
}

// Create a new task and persist it. Returns the created Task (with id).
export async function saveTask(task: Omit<Task, 'id'>): Promise<Task> {
  const list = await getTasks();
  const newTask: Task = { id: uuidv4(), ...task };
  const next = [...list, newTask];
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return newTask;
}

export async function getTaskById(id: string): Promise<Task | null> {
  const list = await getTasks();
  return list.find((t) => t.id === id) || null;
}

export async function updateTask(task: Task): Promise<void> {
  const list = await getTasks();
  const next = list.map((t) => (t.id === task.id ? task : t));
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function deleteTask(id: string): Promise<void> {
  const list = await getTasks();
  const next = list.filter((t) => t.id !== id);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function clearAll(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
