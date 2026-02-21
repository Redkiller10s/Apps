/**
 * Model para gerenciar pagamentos de contas
 */

import { getDatabase } from '../db';

export interface Pagamento {
  id: number;
  contaId: number;
  mesReferencia: string; // 'YYYY-MM'
  dataPagamento: string; // 'YYYY-MM-DD'
  valorPago: number;
}

// Tipo para criação (sem id)
type CriarPagamento = Omit<Pagamento, 'id'>;

/**
 * Lista todos os pagamentos de uma conta
 */
export async function listarPorConta(contaId: number): Promise<Pagamento[]> {
  const db = await getDatabase();
  try {
    const result = await db.getAllAsync<any>(
      'SELECT * FROM pagamentos WHERE contaId = ? ORDER BY dataPagamento DESC',
      [contaId]
    );

    return (result ?? []).map((row) => ({
      id: row?.id ?? 0,
      contaId: row?.contaId ?? 0,
      mesReferencia: row?.mesReferencia ?? '',
      dataPagamento: row?.dataPagamento ?? '',
      valorPago: row?.valorPago ?? 0,
    }));
  } catch (error) {
    console.error('❌ Erro ao listar pagamentos:', error);
    return [];
  }
}

/**
 * Busca um pagamento específico por conta e mês de referência
 */
export async function buscarPorContaEMes(
  contaId: number,
  mesReferencia: string
): Promise<Pagamento | null> {
  const db = await getDatabase();
  try {
    const row = await db.getFirstAsync<any>(
      'SELECT * FROM pagamentos WHERE contaId = ? AND mesReferencia = ?',
      [contaId, mesReferencia]
    );

    if (!row) return null;

    return {
      id: row?.id ?? 0,
      contaId: row?.contaId ?? 0,
      mesReferencia: row?.mesReferencia ?? '',
      dataPagamento: row?.dataPagamento ?? '',
      valorPago: row?.valorPago ?? 0,
    };
  } catch (error) {
    console.error('❌ Erro ao buscar pagamento:', error);
    return null;
  }
}

/**
 * Registra um novo pagamento
 */
export async function criar(dados: CriarPagamento): Promise<number> {
  const db = await getDatabase();
  try {
    // Verifica se já existe pagamento para essa conta nesse mês
    const existente = await buscarPorContaEMes(
      dados?.contaId ?? 0,
      dados?.mesReferencia ?? ''
    );

    if (existente) {
      throw new Error('Já existe um pagamento registrado para este mês');
    }

    const result = await db.runAsync(
      `INSERT INTO pagamentos (contaId, mesReferencia, dataPagamento, valorPago) 
       VALUES (?, ?, ?, ?)`,
      [
        dados?.contaId ?? 0,
        dados?.mesReferencia ?? '',
        dados?.dataPagamento ?? new Date().toISOString().substring(0, 10),
        dados?.valorPago ?? 0,
      ]
    );

    const insertId = result?.lastInsertRowId ?? 0;
    console.log('✅ Pagamento registrado com ID:', insertId);
    return insertId;
  } catch (error) {
    console.error('❌ Erro ao criar pagamento:', error);
    throw error;
  }
}

/**
 * Deleta um pagamento
 */
export async function deletar(id: number): Promise<void> {
  const db = await getDatabase();
  try {
    await db.runAsync('DELETE FROM pagamentos WHERE id = ?', [id]);
    console.log('✅ Pagamento deletado:', id);
  } catch (error) {
    console.error('❌ Erro ao deletar pagamento:', error);
    throw error;
  }
}

/**
 * Deleta pagamento por conta e mês de referência
 */
export async function deletarPorContaEMes(
  contaId: number,
  mesReferencia: string
): Promise<void> {
  const db = await getDatabase();
  try {
    await db.runAsync(
      'DELETE FROM pagamentos WHERE contaId = ? AND mesReferencia = ?',
      [contaId, mesReferencia]
    );
    console.log('✅ Pagamento deletado para conta/mês:', contaId, mesReferencia);
  } catch (error) {
    console.error('❌ Erro ao deletar pagamento:', error);
    throw error;
  }
}
