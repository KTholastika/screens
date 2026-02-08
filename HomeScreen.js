import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

const Profile = require('../assets/Logo.png')
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={Profile}
        style={styles.logo}
      />

      <View style={styles.header}>
            <Text style={styles.logoText}>Daily</Text>
            <Text style={styles.logoText}>Weather</Text>
          </View>
          
          <View style={styles.content}>
            <Text style={styles.title}>Get to Know your weather maps and radar precipitation forecast</Text>
            </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Weather')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center'
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 20
  },
  title: {
    color: 'white',
    fontSize: 26,
    marginBottom: 40
  },
  button: {
    position: 'absolute',
    bottom: 50,
    backgroundColor: '#3D417B',
    paddingHorizontal: 50,
    paddingVertical: 12,
    borderRadius: 10
  },
  buttonText: {
    color: 'white',
    fontSize: 16
  },
   header: {
    alignItems: 'center',
  },
   logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  content: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
