import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [contador, setContador] = useState(0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>💳 Minhas Contas</Text>
        <Text style={styles.subtitulo}>App funcionando!</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>✅ Teste Básico</Text>
        <Text style={styles.cardTexto}>Se você está vendo isso, o app carregou com sucesso!</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>🔢 Contador</Text>
        <Text style={styles.contador}>{contador}</Text>
        <TouchableOpacity 
          style={styles.botao}
          onPress={() => setContador(contador + 1)}
        >
          <Text style={styles.botaoTexto}>Adicionar +1</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>📋 Próximos Passos</Text>
        <Text style={styles.cardTexto}>• Banco de dados funcionando ✅</Text>
        <Text style={styles.cardTexto}>• Interface básica ✅</Text>
        <Text style={styles.cardTexto}>• Adicionar funcionalidades...</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerTexto}>🎉 App Minhas Contas</Text>
        <Text style={styles.footerInfo}>Versão de teste simplificada</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#E9D5FF',
    padding: 32,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4A0E4E',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 18,
    color: '#6B2E6F',
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  cardTexto: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 8,
    lineHeight: 24,
  },
  contador: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E9D5FF',
    textAlign: 'center',
    marginVertical: 16,
  },
  botao: {
    backgroundColor: '#E9D5FF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A0E4E',
  },
  footer: {
    padding: 32,
    alignItems: 'center',
    marginTop: 16,
  },
  footerTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 8,
  },
  footerInfo: {
    fontSize: 14,
    color: '#999999',
  },
});
