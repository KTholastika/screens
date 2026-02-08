import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

const weatherData = [
  { day: 'Wed', condition: 'Cloudy', icon: 'cloud' },
  { day: 'Thu', condition: 'Cloudy', icon: 'cloud' },
  { day: 'Fri', condition: 'Light Rain', icon: 'cloud-drizzle' },
  { day: 'Sat', condition: 'Rain', icon: 'cloud-rain' },
  { day: 'Sun', condition: 'Clear Sky', icon: 'sun' },
];

export default function WeatherScreen({ navigation }) {

  const renderItem = ({ item }) => (
    <View style={styles.forecastDay}>
      <Text style={styles.forecastDayText}>{item.day}</Text>
      <Text style={styles.forecastCondition}>{item.condition}</Text>
    </View>
  );

  return (
    <View style={styles.container}>

      {/* Location */}
      <View style={styles.locationContainer}>
        <Text style={styles.locationText}>Vavuniya, Sri Lanka</Text>
      </View>

      {/* Current Weather */}
      <View style={styles.currentWeather}>
        <Text style={styles.currentTemp}>27°C</Text>
        <Text style={styles.currentCondition}>Cloudy</Text>
      </View>

      {/* Forecast List */}
      <FlatList
        data={weatherData}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Details')}
      >
        <Text style={styles.buttonText}>See More</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  locationText: {
    fontSize: 20,
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  currentWeather: {
    alignItems: 'center',
    marginVertical: 30,
  },
  currentTemp: {
    fontSize: 64,
    color: '#fff',
    fontWeight: '300',
  },
  currentCondition: {
    fontSize: 24,
    color: '#4A90E2',
    fontWeight: '600',
  },
  forecastDay: {
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  forecastDayText: {
    color: '#fff',
    fontSize: 18,
    width: 60,
  },
  forecastCondition: {
    color: '#ccc',
    fontSize: 16,
    width: 120,
  },
  button: {
    alignSelf: 'center',
    marginTop: 20,
    backgroundColor: '#3D417B',
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
