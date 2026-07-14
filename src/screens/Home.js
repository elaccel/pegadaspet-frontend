import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home({ navigation }) {
  // Função para verificar se o usuário está logado ao entrar na tela
  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem('@auth_token');
      if (!token) {
        // Se não tiver token, volta para o Login
        navigation.replace('Login');
      }
    };
    checkLogin();
  }, []);

  // Função para deslogar (logout)
  const handleLogout = async () => {
    try {
      // Remove o token do armazenamento local
      await AsyncStorage.removeItem('@auth_token');
      // Volta para a tela de Login
      navigation.replace('Login');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível fazer logout.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Pegadas Pet!</Text>
      <Text style={styles.subtitle}>Você está na tela inicial.</Text>
      <View style={styles.buttonContainer}>
        <Button title="Sair" onPress={handleLogout} color="#e74c3c" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 30,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '80%',
    marginTop: 20,
  },
});