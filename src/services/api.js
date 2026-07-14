import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Substitua pela URL do seu backend quando estiver rodando.
const API_URL = 'http://192.168.0.100:8000/api'; // ALTERE para o IP/porta corretos

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token automaticamente em todas as requisições
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('@auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    } catch (error) {
      console.log('Erro ao adicionar token:', error);
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros de autenticação
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.response && error.response.status === 401) {
      console.log('Token expirado ou inválido');
      try {
        await AsyncStorage.removeItem('@auth_token');
        await AsyncStorage.removeItem('@user_data');
        // Opcional: notificar o usuário que precisa fazer login novamente
      } catch (err) {
        console.log('Erro ao limpar dados:', err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;