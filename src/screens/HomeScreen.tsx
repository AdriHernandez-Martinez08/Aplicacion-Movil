import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
interface EventItem {
  titulo: string;
  descripcion: string;
  fecha: string;
  coords: { latitude: number; longitude: number };
}

export default function HomeScreen({ navigation }: Props) {
  const [citas, setCitas] = useState<EventItem[]>([]);

  useEffect(() => {
    const cargarCitas = async () => {
      const data = await AsyncStorage.getItem('citas');
      if (data) setCitas(JSON.parse(data));
    };
    const unsubscribe = navigation.addListener('focus', cargarCitas);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Button icon="plus" mode="contained" onPress={() => navigation.navigate('AddEvent')}>
        Nueva Cita
      </Button>

      <FlatList
        data={citas}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Card style={{ marginTop: 10 }}>
            <Card.Title title={item.titulo} subtitle={item.fecha} />
            <Card.Content>
              <Text>{item.descripcion}</Text>
              <Button onPress={() => navigation.navigate('Map', { coords: item.coords })}>
                Ver Mapa
              </Button>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}
