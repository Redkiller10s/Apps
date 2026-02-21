/**
 * Database implementation for mobile platforms (iOS/Android)
 */

import * as SQLite from 'expo-sqlite';

export async function openDatabase(name: string): Promise<SQLite.SQLiteDatabase> {
  try {
    const db = await SQLite.openDatabaseAsync(name);
    console.log('✅ Banco de dados aberto com sucesso:', name);
    return db;
  } catch (error) {
    console.error('❌ Erro ao abrir banco de dados:', error);
    throw error;
  }
}
