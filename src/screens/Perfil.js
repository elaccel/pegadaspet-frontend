import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Perfil({ navigation }) {
  const { user, signOut } = useAuth();
  const [nome, setNome] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [editando, setEditando] = useState(false);
  const [loading, setLoading] = useState(false);

  // Função para salvar as alterações do nome
  const handleSalvarNome = async () => {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'O nome não pode ficar vazio');
      return;
    }

    setLoading(true);
    try {
      // Atualiza o nome no AsyncStorage
      const userData = await AsyncStorage.getItem('@user_data');
      if (userData) {
        const userObj = JSON.parse(userData);
        userObj.name = nome.trim();
        await AsyncStorage.setItem('@user_data', JSON.stringify(userObj));
        
        // Atualiza o contexto (opcional - você pode criar uma função no AuthContext)
        Alert.alert('Sucesso', 'Nome atualizado com sucesso!');
        setEditando(false);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o nome');
    } finally {
      setLoading(false);
    }
  };

  // Função para confirmar logout
  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', onPress: signOut, style: 'destructive' },
      ],
      { cancelable: true }
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Cabeçalho com foto de perfil */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0)?.toUpperCase() || '?'}
          </Text>
        </View>
        {!editando && (
          <Text style={styles.userName}>{user?.name || 'Usuário'}</Text>
        )}
        <Text style={styles.userEmail}>{email}</Text>
      </View>

      {/* Área de edição do nome */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informações Pessoais</Text>
        
        {editando ? (
          <>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Nome completo</Text>
              <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setNome}
                placeholder="Digite seu nome"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  setNome(user?.name || '');
                  setEditando(false);
                }}
                disabled={loading}
              >
                <Text style={styles.buttonText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSalvarNome}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.buttonText}>Salvar</Text>
                )}
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Nome</Text>
              <Text style={styles.infoValue}>{user?.name || 'Não definido'}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>E-mail</Text>
              <Text style={styles.infoValue}>{email || 'Não definido'}</Text>
            </View>

            <TouchableOpacity
              style={[styles.button, styles.editButton]}
              onPress={() => setEditando(true)}
            >
              <Text style={styles.buttonText}>Editar Nome</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Opções do app */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Opções</Text>
        
        <TouchableOpacity
          style={styles.optionItem}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.optionText}>🏠 Ir para Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionItem, styles.optionLogout]}
          onPress={handleLogout}
        >
          <Text style={styles.optionTextLogout}>🚪 Sair da conta</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>Pegadas Pet v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#3498db',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#3498db',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#ecf0f1',
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  infoValue: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#3498db',
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: '#2ecc71',
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  optionItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  optionLogout: {
    borderBottomWidth: 0,
  },
  optionText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  optionTextLogout: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  version: {
    textAlign: 'center',
    color: '#bdc3c7',
    fontSize: 12,
    marginVertical: 20,
  },
});