import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Task } from '../types/task';

export default function TaskItem({ task }: { task: Task }) {
  return (
    <View style={localStyles.row}>
      <View style={{ flex: 1 }}>
        <Text style={[localStyles.title, task.completed && { textDecorationLine: 'line-through', color: '#666' }]}>{task.title}</Text>
        {task.dueDate ? <Text style={localStyles.small}>Vence: {task.dueDate}</Text> : null}
      </View>
      <View style={{ justifyContent: 'center' }}>
        <Text style={{ color: task.completed ? 'green' : '#999' }}>{task.completed ? '✓' : '○'}</Text>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  row: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '600' },
  small: { fontSize: 12, color: '#666', marginTop: 4 },
});
