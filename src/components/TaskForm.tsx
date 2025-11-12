import React, { useState } from 'react';
import { View } from 'react-native';
import { TextInput, Button, Switch, Text } from 'react-native-paper';
import notifications from '../notifications';

import { TaskFormProps } from '../types/taskform';

export default function TaskForm({ onSubmit, initial }: TaskFormProps) {
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [dueDate, setDueDate] = useState(initial?.dueDate || '');
  const [reminderMinutes, setReminderMinutes] = useState<number | undefined>(undefined);
  const [enableReminder, setEnableReminder] = useState(false);

  const submit = () => {
    if (!title.trim()) return;
    const task = {
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate.trim(),
      completed: initial?.completed || false,
    };
    onSubmit(task);
    if (enableReminder && reminderMinutes && reminderMinutes > 0) {
      notifications.scheduleNotification(task, reminderMinutes);
    }
  };

  return (
    <View style={{ padding: 12 }}>
      <TextInput label="Título" value={title} onChangeText={setTitle} mode="outlined" style={{ marginBottom: 8 }} />
      <TextInput label="Descripción (opcional)" value={description} onChangeText={setDescription} mode="outlined" style={{ marginBottom: 8 }} />
      <TextInput label="Fecha límite (texto libre)" value={dueDate} onChangeText={setDueDate} mode="outlined" style={{ marginBottom: 12 }} />

      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Text>Recordarme</Text>
        <Switch value={enableReminder} onValueChange={setEnableReminder} style={{ marginLeft: 12 }} />
      </View>

      {enableReminder ? (
        <TextInput
          label="Minutos hasta el recordatorio"
          value={reminderMinutes ? String(reminderMinutes) : ''}
          onChangeText={(t: string) => setReminderMinutes(t ? parseInt(t, 10) : undefined)}
          keyboardType="numeric"
          mode="outlined"
          style={{ marginBottom: 12 }}
        />
      ) : null}

      <Button mode="contained" onPress={submit} disabled={!title.trim()}>
        Guardar
      </Button>
    </View>
  );
}
