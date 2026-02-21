/**
 * Contexto para garantir inicialização correta do banco de dados
 * Previne race conditions
 */

import { createContext, useContext, useEffect, useState } from 'react';
import { runMigrations } from '../database/migrations';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

interface DatabaseContextType {
  isReady: boolean;
  error: string | null;
}

const DatabaseContext = createContext<DatabaseContextType>({
  isReady: false,
  error: null,
});

export function useDatabaseReady() {
  return useContext(DatabaseContext);
}

export function DatabaseProvider({ children }: { children: any }) {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function initDatabase() {
      try {
        console.log('[DatabaseProvider] Inicializando banco...');
        await runMigrations();
        
        if (isMounted) {
          console.log('[DatabaseProvider] Banco pronto!');
          setIsReady(true);
        }
      } catch (err: any) {
        console.error('[DatabaseProvider] Erro ao inicializar:', err);
        console.error('[DatabaseProvider] Stack:', err?.stack);
        if (isMounted) {
          setError(err?.message || String(err) || 'Erro desconhecido');
        }
      }
    }

    initDatabase();

    return () => {
      isMounted = false;
    };
  }, []);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorIcon}>X</Text>
        <Text style={styles.errorTitle}>Erro ao Inicializar</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <Text style={styles.errorHint}>
          Tente reiniciar o app
        </Text>
      </View>
    );
  }

  if (!isReady) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#E9D5FF" />
        <Text style={styles.loadingText}>Inicializando banco de dados...</Text>
        <Text style={styles.loadingHint}>Aguarde um momento</Text>
      </View>
    );
  }

  return (
    <DatabaseContext.Provider value={{ isReady, error }}>
      {children}
    </DatabaseContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
  loadingHint: {
    marginTop: 8,
    fontSize: 14,
    color: '#999999',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F44336',
    marginBottom: 12,
  },
  errorMessage: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorHint: {
    fontSize: 12,
    color: '#999999',
    fontStyle: 'italic',
  },
});
