import React, { useState, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'AddEvent'>;

export default function AddEventScreen({ navigation }: Props) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fecha, setFecha] = useState('');
  const [clima, setClima] = useState('');
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setCoords(loc.coords);

        const resp = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${loc.coords.latitude}&lon=${loc.coords.longitude}&appid=TU_API_KEY&units=metric&lang=es`
        );
        const data = await resp.json();
        setClima(`${data.main.temp}°C - ${data.weather[0].description}`);
      }
    })();
  }, []);

  const guardarCita = async () => {
    if (!titulo || !descripcion || !fecha || !coords) return;
    const nueva = { titulo, descripcion, fecha, coords };
    const data = await AsyncStorage.getItem('citas');
    const citas = data ? JSON.parse(data) : [];
    citas.push(nueva);
    await AsyncStorage.setItem('citas', JSON.stringify(citas));
    navigation.goBack();
  };

  return (
    <ScrollView style={{ padding: 20 }}>
      <TextInput label="Título" value={titulo} onChangeText={setTitulo} style={{ marginBottom: 10 }} />
      <TextInput label="Descripción" value={descripcion} onChangeText={setDescripcion} style={{ marginBottom: 10 }} />
      <TextInput label="Fecha" value={fecha} onChangeText={setFecha} style={{ marginBottom: 10 }} />
      <Button mode="contained" onPress={guardarCita}>Guardar</Button>
      {clima ? <Text style={{ marginTop: 20 }}>Clima actual: {clima}</Text> : null}
    </ScrollView>
  );
}
