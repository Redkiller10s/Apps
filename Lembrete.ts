/**
 * Model para gerenciar lembretes de contas
 */

import { getDatabase } from '../db';

export interface Lembrete {
  id: number;
  contaId: number;
  diasAntes: number; // Ex: 7, 1, 0 (0 = no dia)
  horario: string; // 'HH:MM'
  ativo: boolean;
}

// Tipo para criação (sem id)
type CriarLembrete = Omit<Lembrete, 'id'>;

/**
 * Lista todos os lembretes de uma conta
 */
export async function listarPorConta(contaId: number): Promise<Lembrete[]> {
  const db = await getDatabase();
  try {
    const result = await db.getAllAsync<any>(
      'SELECT * FROM lembretes WHERE contaId = ? ORDER BY diasAntes DESC',
      [contaId]
    );

    return (result ?? []).map((row) => ({
      id: row?.id ?? 0,
      contaId: row?.contaId ?? 0,
      diasAntes: row?.diasAntes ?? 0,
      horario: row?.horario ?? '09:00',
      ativo: Boolean(row?.ativo),
    }));
  } catch (error) {
    console.error('❌ Erro ao listar lembretes:', error);
    return [];
  }
}

/**
 * Cria um novo lembrete
 */
export async function criar(dados: CriarLembrete): Promise<number> {
  const db = await getDatabase();
  try {
    const result = await db.runAsync(
      `INSERT INTO lembretes (contaId, diasAntes, horario, ativo) 
       VALUES (?, ?, ?, ?)`,
      [
        dados?.contaId ?? 0,
        dados?.diasAntes ?? 0,
        dados?.horario ?? '09:00',
        dados?.ativo ? 1 : 0,
      ]
    );

    const insertId = result?.lastInsertRowId ?? 0;
    console.log('✅ Lembrete criado com ID:', insertId);
    return insertId;
  } catch (error) {
    console.error('❌ Erro ao criar lembrete:', error);
    throw error;
  }
}

/**
 * Atualiza um lembrete existente
 */
export async function atualizar(
  id: number,
  dados: Partial<CriarLembrete>
): Promise<void> {
  const db = await getDatabase();
  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (dados?.diasAntes !== undefined) {
      fields.push('diasAntes = ?');
      values.push(dados.diasAntes);
    }
    if (dados?.horario !== undefined) {
      fields.push('horario = ?');
      values.push(dados.horario);
    }
    if (dados?.ativo !== undefined) {
      fields.push('ativo = ?');
      values.push(dados.ativo ? 1 : 0);
    }

    if (fields.length === 0) return;

    values.push(id);
    await db.runAsync(
      `UPDATE lembretes SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    console.log('✅ Lembrete atualizado:', id);
  } catch (error) {
    console.error('❌ Erro ao atualizar lembrete:', error);
    throw error;
  }
}

/**
 * Deleta um lembrete
 */
export async function deletar(id: number): Promise<void> {
  const db = await getDatabase();
  try {
    await db.runAsync('DELETE FROM lembretes WHERE id = ?', [id]);
    console.log('✅ Lembrete deletado:', id);
  } catch (error) {
    console.error('❌ Erro ao deletar lembrete:', error);
    throw error;
  }
}
