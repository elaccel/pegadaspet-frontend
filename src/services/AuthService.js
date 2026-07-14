import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Serviço para gerenciar autenticação
const AuthService = {
  // Fazer login
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    }
  },

  // Fazer cadastro
  register: async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      return response.data;
    } catch (error) {
      console.error('Erro no cadastro:', error);
      throw error;
    }
  },

  // Salvar dados do usuário e token localmente
  saveSession: async (token, user) => {
    try {
      await AsyncStorage.setItem('@auth_token', token);
      await AsyncStorage.setItem('@user_data', JSON.stringify(user));
      api.defaults.headers.Authorization = `Bearer ${token}`;
      return true;
    } catch (error) {
      console.error('Erro ao salvar sessão:', error);
      return false;
    }
  },

  // Limpar dados da sessão (logout)
  clearSession: async () => {
    try {
      await AsyncStorage.removeItem('@auth_token');
      await AsyncStorage.removeItem('@user_data');
      delete api.defaults.headers.Authorization;
      return true;
    } catch (error) {
      console.error('Erro ao limpar sessão:', error);
      return false;
    }
  },

  // Recuperar dados do usuário salvos
  getStoredUser: async () => {
    try {
      const token = await AsyncStorage.getItem('@auth_token');
      const userData = await AsyncStorage.getItem('@user_data');
      
      if (token && userData) {
        api.defaults.headers.Authorization = `Bearer ${token}`;
        return {
          token,
          user: JSON.parse(userData)
        };
      }
      return null;
    } catch (error) {
      console.error('Erro ao recuperar dados:', error);
      return null;
    }
  },

  // Verificar se o usuário está autenticado
  isAuthenticated: async () => {
    try {
      const token = await AsyncStorage.getItem('@auth_token');
      return token !== null;
    } catch (error) {
      return false;
    }
  }
};

export default AuthService;