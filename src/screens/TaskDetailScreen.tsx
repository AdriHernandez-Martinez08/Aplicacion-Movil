import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { Task } from '../types/task';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { getTaskById, updateTask, deleteTask } from '../storage/tasks';
import styles from '../styles/index';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;

export default function TaskDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    (async () => {
      const t = await getTaskById(id);
      setTask(t);
    })();
  }, [id]);

  if (!task) return <View style={styles.container}><Text>Cargando...</Text></View>;

  const toggleCompleted = async () => {
    const updated = { ...task, completed: !task.completed };
    await updateTask(updated);
    setTask(updated);
  };

  const onDelete = () => {
    Alert.alert('Eliminar', '¿Quieres eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => { await deleteTask(id); navigation.navigate('Home'); } },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      {task.description ? <Text style={styles.paragraph}>{task.description}</Text> : null}
      {task.dueDate ? <Text>Vence: {task.dueDate}</Text> : null}
      <View style={{ marginTop: 12 }}>
        <Button title={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'} onPress={toggleCompleted} />
      </View>
      <View style={{ marginTop: 8 }}>
        <Button title="Eliminar" onPress={onDelete} color="#c00" />
      </View>
    </View>
  );
}
