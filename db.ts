/**
 * Configuração e inicialização do banco de dados SQLite
 * Mobile platforms (iOS/Android)
 */

import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'minhas_contas.db';

let dbInstance: SQLite.SQLiteDatabase | null = null;
let isInitializing = false;
let initPromise: Promise<SQLite.SQLiteDatabase> | null = null;

/**
 * Abre ou cria o banco de dados SQLite
 * Retorna a mesma instância em chamadas subsequentes
 * Garante que apenas uma inicialização ocorra por vez
 */
export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  // Se já temos uma instância, retorna imediatamente
  if (dbInstance) {
    return dbInstance;
  }

  // Se está inicializando, aguarda a inicialização em andamento
  if (isInitializing && initPromise) {
    return initPromise;
  }

  // Inicia a inicialização
  isInitializing = true;
  initPromise = (async () => {
    try {
      console.log('🔄 Abrindo banco de dados:', DATABASE_NAME);
      const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
      
      // Configura o banco para melhor performance e segurança
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;
      `);
      
      dbInstance = db;
      console.log('✅ Banco de dados aberto com sucesso');
      return db;
    } catch (error) {
      console.error('❌ Erro ao abrir banco de dados:', error);
      dbInstance = null;
      throw error;
    } finally {
      isInitializing = false;
      initPromise = null;
    }
  })();

  return initPromise;
}

/**
 * Fecha o banco de dados (usado principalmente em testes)
 */
export async function closeDatabase(): Promise<void> {
  if (dbInstance) {
    await dbInstance?.closeAsync?.();
    dbInstance = null;
    console.log('🔒 Banco de dados fechado');
  }
}

/**
 * Executa uma query SQL e retorna os resultados
 */
export async function executeSql(
  query: string,
  params: any[] = []
): Promise<any> {
  const db = await getDatabase();
  try {
    const result = await db.runAsync(query, params);
    return result;
  } catch (error) {
    console.error('❌ Erro ao executar SQL:', query, error);
    throw error;
  }
}

/**
 * Executa uma query SQL e retorna todas as linhas
 */
export async function getAllAsync<T = any>(
  query: string,
  params: any[] = []
): Promise<T[]> {
  const db = await getDatabase();
  try {
    const result = await db.getAllAsync<T>(query, params);
    return result ?? [];
  } catch (error) {
    console.error('❌ Erro ao buscar dados:', query, error);
    return [];
  }
}

/**
 * Executa uma query SQL e retorna a primeira linha
 */
export async function getFirstAsync<T = any>(
  query: string,
  params: any[] = []
): Promise<T | null> {
  const db = await getDatabase();
  try {
    const result = await db.getFirstAsync<T>(query, params);
    return result ?? null;
  } catch (error) {
    console.error('❌ Erro ao buscar dados:', query, error);
    return null;
  }
}
