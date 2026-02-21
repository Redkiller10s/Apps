/**
 * Model para gerenciar categorias de contas
 */

import { getDatabase } from '../db';

export interface Categoria {
  id: number;
  nome: string;
  icone: string;
  cor: string;
  ehPadrao: boolean;
  ativa: boolean;
}

// Tipo para criação (sem id)
type CriarCategoria = Omit<Categoria, 'id'>;

/**
 * Lista todas as categorias ativas
 */
export async function listarTodas(): Promise<Categoria[]> {
  const db = await getDatabase();
  try {
    const result = await db.getAllAsync<any>(
      'SELECT * FROM categorias WHERE ativa = 1 ORDER BY nome'
    );

    return (result ?? []).map((row) => ({
      id: row?.id ?? 0,
      nome: row?.nome ?? '',
      icone: row?.icone ?? 'help-circle',
      cor: row?.cor ?? '#999999',
      ehPadrao: Boolean(row?.ehPadrao),
      ativa: Boolean(row?.ativa),
    }));
  } catch (error) {
    console.error('❌ Erro ao listar categorias:', error);
    return [];
  }
}

/**
 * Busca uma categoria por ID
 */
export async function buscarPorId(id: number): Promise<Categoria | null> {
  const db = await getDatabase();
  try {
    const row = await db.getFirstAsync<any>(
      'SELECT * FROM categorias WHERE id = ?',
      [id]
    );

    if (!row) return null;

    return {
      id: row?.id ?? 0,
      nome: row?.nome ?? '',
      icone: row?.icone ?? 'help-circle',
      cor: row?.cor ?? '#999999',
      ehPadrao: Boolean(row?.ehPadrao),
      ativa: Boolean(row?.ativa),
    };
  } catch (error) {
    console.error('❌ Erro ao buscar categoria:', error);
    return null;
  }
}

/**
 * Cria uma nova categoria
 */
export async function criar(dados: CriarCategoria): Promise<number> {
  const db = await getDatabase();
  try {
    const result = await db.runAsync(
      `INSERT INTO categorias (nome, icone, cor, ehPadrao, ativa) 
       VALUES (?, ?, ?, ?, ?)`,
      [
        dados?.nome ?? '',
        dados?.icone ?? 'help-circle',
        dados?.cor ?? '#999999',
        dados?.ehPadrao ? 1 : 0,
        dados?.ativa ? 1 : 0,
      ]
    );

    const insertId = result?.lastInsertRowId ?? 0;
    console.log('✅ Categoria criada com ID:', insertId);
    return insertId;
  } catch (error) {
    console.error('❌ Erro ao criar categoria:', error);
    throw error;
  }
}

/**
 * Atualiza uma categoria existente
 */
export async function atualizar(
  id: number,
  dados: Partial<CriarCategoria>
): Promise<void> {
  const db = await getDatabase();
  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (dados?.nome !== undefined) {
      fields.push('nome = ?');
      values.push(dados.nome);
    }
    if (dados?.icone !== undefined) {
      fields.push('icone = ?');
      values.push(dados.icone);
    }
    if (dados?.cor !== undefined) {
      fields.push('cor = ?');
      values.push(dados.cor);
    }
    if (dados?.ativa !== undefined) {
      fields.push('ativa = ?');
      values.push(dados.ativa ? 1 : 0);
    }

    if (fields.length === 0) return;

    values.push(id);
    await db.runAsync(
      `UPDATE categorias SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    console.log('✅ Categoria atualizada:', id);
  } catch (error) {
    console.error('❌ Erro ao atualizar categoria:', error);
    throw error;
  }
}

/**
 * Deleta uma categoria (soft delete - marca como inativa)
 */
export async function deletar(id: number): Promise<void> {
  const db = await getDatabase();
  try {
    // Não permite deletar categorias padrão
    const categoria = await buscarPorId(id);
    if (categoria?.ehPadrao) {
      throw new Error('Não é possível deletar categorias padrão');
    }

    await db.runAsync('UPDATE categorias SET ativa = 0 WHERE id = ?', [id]);
    console.log('✅ Categoria deletada (soft delete):', id);
  } catch (error) {
    console.error('❌ Erro ao deletar categoria:', error);
    throw error;
  }
}
