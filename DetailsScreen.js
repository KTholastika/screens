import React from 'react';
import { 
  View, Text, StyleSheet, Image, SafeAreaView, ScrollView, TouchableOpacity, StatusBar 
} from 'react-native';

const Profile = require('../assets/Logo.png');

export default function DetailsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>

        {/* Header */}
        <View style={styles.aboutHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>About Today</Text>
          <View style={{ width: 28 }} /> 
        </View>

        {/* Logo */}
        <Image source={Profile} style={styles.logo} />

        {/* Date */}
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>Wednesday, 7 Jan</Text>
        </View>

        {/* Temperature */}
        <View style={styles.temperatureContainer}>
          <Text style={styles.temperature}>27°C</Text>
          <Text style={styles.weatherType}>Rain</Text>
        </View>

        {/* Weather Details */}
        <View style={styles.weatherDetails}>
          <View style={styles.detailCard}>
            <Text style={styles.detailValue}>90%</Text>
            <Text style={styles.detailLabel}>Rain</Text>
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailValue}>7 Km/h</Text>
            <Text style={styles.detailLabel}>Wind</Text>
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailValue}>21%</Text>
            <Text style={styles.detailLabel}>Humidity</Text>
          </View>
        </View>

        {/* See More Button */}
        <TouchableOpacity 
          style={styles.seeMoreButton}
          onPress={() => navigation.navigate('Home')} // replace 'Home' with your target screen
        >
          <Text style={styles.seeMoreText}>Go back to Home</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  scrollContainer: {
    padding: 20,
  },
  aboutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  screenTitle: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '600',
  },
  logo: {
    width: 140,
    height: 140,
    alignSelf: 'center',
    marginBottom: 20,
  },
  dateContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  dateText: {
    fontSize: 18,
    color: '#fff',
  },
  temperatureContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '300',
    color: '#fff',
  },
  weatherType: {
    fontSize: 24,
    color: '#4A90E2',
    fontWeight: '600',
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
  },
  detailCard: {
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderRadius: 20,
    width: '30%',
    elevation: 3,
  },
  detailValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  seeMoreButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  seeMoreText: {
    fontSize: 16,
    color: '#4A90E2',
    marginRight: 8,
    fontWeight: '500',
  },
});
