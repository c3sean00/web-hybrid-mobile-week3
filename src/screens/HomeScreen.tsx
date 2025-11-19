import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text, Button} from 'react-native-paper';

const HomeScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={styles.title}>
        Home Screen
      </Text>
      <Text variant="bodyLarge" style={styles.text}>
        Material Design Navigation App
      </Text>
      <Button 
        mode="contained" 
        onPress={() => navigation.navigate('Second')}
        style={styles.button}>
        Go to Second Screen
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    marginBottom: 16,
    color: '#6200ee',
  },
  text: {
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    marginTop: 16,
  },
});

export default HomeScreen;