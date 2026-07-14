import React, { createContext, useState, useContext, useEffect } from 'react';
import AuthService from '../services/AuthService';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verifica se há token salvo ao iniciar o app
  useEffect(() => {
    const loadStoredData = async () => {
      try {
        const session = await AuthService.getStoredUser();
        if (session) {
          setUser(session.user);
        }
      } catch (error) {
        console.log('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStoredData();
  }, []);

  // Função de login
  const signIn = async (email, password) => {
    try {
      const response = await AuthService.login(email, password);
      const { token, user } = response;
      
      // Salva a sessão
      await AuthService.saveSession(token, user);
      setUser(user);
      
      return { success: true };
    } catch (error) {
      console.log('Erro no login:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erro ao fazer login' 
      };
    }
  };

  // Função de cadastro
  const signUp = async (name, email, password) => {
    try {
      const response = await AuthService.register(name, email, password);
      const { token, user } = response;
      
      // Salva a sessão
      await AuthService.saveSession(token, user);
      setUser(user);
      
      return { success: true };
    } catch (error) {
      console.log('Erro no cadastro:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erro ao fazer cadastro' 
      };
    }
  };

  // Função de logout
  const signOut = async () => {
    try {
      await AuthService.clearSession();
      setUser(null);
    } catch (error) {
      console.log('Erro ao fazer logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};