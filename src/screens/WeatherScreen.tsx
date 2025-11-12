import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, TextInput, Card } from 'react-native-paper';

export default function WeatherScreen() {
  const [city, setCity] = React.useState('');
  const [data, setData] = React.useState<any>(null);

  const getWeather = async () => {
    if (!city) return;
    const apiKey = 'TU_API_KEY';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=es&appid=${apiKey}`;
    const response = await fetch(url);
    const json = await response.json();
    setData(json);
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Ciudad"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />
      <Button mode="contained" onPress={getWeather}>
        Buscar clima
      </Button>

      {data && data.main && (
        <Card style={styles.card}>
          <Card.Title title={data.name} />
          <Card.Content>
            <Text>Temperatura: {data.main.temp}°C</Text>
            <Text>Condición: {data.weather[0].description}</Text>
          </Card.Content>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { marginBottom: 15 },
  card: { marginTop: 20 },
});
