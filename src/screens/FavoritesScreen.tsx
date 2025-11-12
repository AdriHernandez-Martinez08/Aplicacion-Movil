import * as React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Button, TextInput, Card } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FavoritesScreen() {
  const [city, setCity] = React.useState('');
  const [favorites, setFavorites] = React.useState<string[]>([]);

  React.useEffect(() => {
    const loadCities = async () => {
      const saved = await AsyncStorage.getItem('cities');
      if (saved) setFavorites(JSON.parse(saved));
    };
    loadCities();
  }, []);

  const addCity = async () => {
    if (!city) return;
    const newList = [...favorites, city];
    setFavorites(newList);
    await AsyncStorage.setItem('cities', JSON.stringify(newList));
    setCity('');
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Ciudades favoritas</Text>
      <TextInput
        label="Agregar ciudad"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />
      <Button mode="contained" onPress={addCity}>Guardar</Button>

      <FlatList
        data={favorites}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content><Text>{item}</Text></Card.Content>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { marginVertical: 10 },
  card: { marginVertical: 5 },
});
