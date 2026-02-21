/**
 * Database implementation for web platform (mock)
 * expo-sqlite doesn't work on web, so we provide a mock implementation
 */

const createMockDB = () => ({
  runAsync: async () => ({ lastInsertRowId: 0, changes: 0 }),
  getAllAsync: async () => [],
  getFirstAsync: async () => null,
  execAsync: async () => {},
  closeAsync: async () => {},
});

let dbInstance: any = null;

export async function getDatabase(): Promise<any> {
  if (dbInstance) {
    return dbInstance;
  }

  console.log('⚠️ Web platform - using mock database');
  dbInstance = createMockDB();
  return dbInstance;
}

export async function closeDatabase(): Promise<void> {
  if (dbInstance) {
    await dbInstance?.closeAsync?.();
    dbInstance = null;
    console.log('🔒 Banco de dados fechado');
  }
}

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
