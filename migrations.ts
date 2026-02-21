/**
 * Migrations do banco de dados
 * Cria todas as tabelas e insere dados iniciais (seed)
 */

import { getDatabase } from './db';
import { CATEGORIAS_PADRAO } from '../constants/categoriasDefault';

/**
 * Executa todas as migrations do banco de dados
 * Cria tabelas e insere dados iniciais se não existirem
 */
export async function runMigrations(): Promise<void> {
  const db = await getDatabase();

  try {
    console.log('🔄 Iniciando migrations...');

    // Criar todas as tabelas em uma única transação para garantir consistência
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS categorias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        icone TEXT NOT NULL,
        cor TEXT NOT NULL,
        ehPadrao INTEGER DEFAULT 0,
        ativa INTEGER DEFAULT 1
      );
      
      CREATE TABLE IF NOT EXISTS contas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        categoriaId INTEGER NOT NULL,
        valorPadrao REAL NOT NULL,
        diaVencimento INTEGER NOT NULL,
        recorrencia TEXT DEFAULT 'nenhuma',
        ehParcelada INTEGER DEFAULT 0,
        numeroParcelas INTEGER,
        parcelaAtual INTEGER,
        grupoParcelamentoId TEXT,
        mesInicio TEXT,
        ativa INTEGER DEFAULT 1,
        criadoEm TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (categoriaId) REFERENCES categorias(id)
      );
      
      CREATE TABLE IF NOT EXISTS pagamentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        contaId INTEGER NOT NULL,
        mesReferencia TEXT NOT NULL,
        dataPagamento TEXT NOT NULL,
        valorPago REAL NOT NULL,
        FOREIGN KEY (contaId) REFERENCES contas(id) ON DELETE CASCADE,
        UNIQUE(contaId, mesReferencia)
      );
      
      CREATE TABLE IF NOT EXISTS lembretes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        contaId INTEGER NOT NULL,
        diasAntes INTEGER NOT NULL,
        horario TEXT DEFAULT '09:00',
        ativo INTEGER DEFAULT 1,
        FOREIGN KEY (contaId) REFERENCES contas(id) ON DELETE CASCADE
      );
      
      CREATE TABLE IF NOT EXISTS configuracoes (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        temaAtivo TEXT DEFAULT 'lavanda',
        corDestaque TEXT DEFAULT '#E9D5FF',
        tamanhoFonte TEXT DEFAULT 'medio'
      );
    `);
    console.log('✅ Todas as tabelas criadas com sucesso');

    // Seed: Inserir categorias padrão se não existirem
    const categoriesCount = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM categorias'
    );

    if ((categoriesCount?.count ?? 0) === 0) {
      console.log('🌱 Inserindo categorias padrão...');
      for (const cat of CATEGORIAS_PADRAO) {
        await db.runAsync(
          `INSERT INTO categorias (nome, icone, cor, ehPadrao, ativa) 
           VALUES (?, ?, ?, ?, ?)`,
          [cat.nome, cat.icone, cat.cor, cat.ehPadrao ? 1 : 0, cat.ativa ? 1 : 0]
        );
      }
      console.log('✅ Categorias padrão inseridas');
    }

    // Seed: Inserir configurações padrão se não existirem
    const configCount = await db.getFirstAsync<{ count: number }>(
      'SELECT COUNT(*) as count FROM configuracoes'
    );

    if ((configCount?.count ?? 0) === 0) {
      console.log('🌱 Inserindo configurações padrão...');
      await db.runAsync(
        `INSERT INTO configuracoes (id, temaAtivo, corDestaque, tamanhoFonte) 
         VALUES (1, 'lavanda', '#E9D5FF', 'medio')`
      );
      console.log('✅ Configurações padrão inseridas');
    }

    console.log('✅ Migrations concluídas com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao executar migrations:', error);
    throw error;
  }
}
