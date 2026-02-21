/**
 * Model para gerenciar contas a pagar
 */

import { getDatabase } from '../db';
import { v4 as uuidv4 } from 'uuid';

export interface Conta {
  id: number;
  nome: string;
  categoriaId: number;
  valorPadrao: number;
  diaVencimento: number;
  recorrencia: 'nenhuma' | 'mensal' | 'anual';
  ehParcelada: boolean;
  numeroParcelas?: number;
  parcelaAtual?: number;
  grupoParcelamentoId?: string;
  mesInicio: string; // 'YYYY-MM'
  ativa: boolean;
  criadoEm: string;
}

// Tipo para criação (sem id)
type CriarConta = Omit<Conta, 'id' | 'criadoEm'>;

/**
 * Lista todas as contas ativas
 */
export async function listarTodas(): Promise<Conta[]> {
  const db = await getDatabase();
  try {
    const result = await db.getAllAsync<any>(
      `SELECT c.*, cat.nome as categoriaNome, cat.icone as categoriaIcone, cat.cor as categoriaCor
       FROM contas c
       LEFT JOIN categorias cat ON c.categoriaId = cat.id
       WHERE c.ativa = 1
       ORDER BY c.diaVencimento, c.nome`
    );

    return (result ?? []).map((row) => ({
      id: row?.id ?? 0,
      nome: row?.nome ?? '',
      categoriaId: row?.categoriaId ?? 0,
      valorPadrao: row?.valorPadrao ?? 0,
      diaVencimento: row?.diaVencimento ?? 1,
      recorrencia: (row?.recorrencia ?? 'nenhuma') as 'nenhuma' | 'mensal' | 'anual',
      ehParcelada: Boolean(row?.ehParcelada),
      numeroParcelas: row?.numeroParcelas ?? undefined,
      parcelaAtual: row?.parcelaAtual ?? undefined,
      grupoParcelamentoId: row?.grupoParcelamentoId ?? undefined,
      mesInicio: row?.mesInicio ?? '',
      ativa: Boolean(row?.ativa),
      criadoEm: row?.criadoEm ?? '',
    }));
  } catch (error) {
    console.error('❌ Erro ao listar contas:', error);
    return [];
  }
}

/**
 * Busca uma conta por ID
 */
export async function buscarPorId(id: number): Promise<Conta | null> {
  const db = await getDatabase();
  try {
    const row = await db.getFirstAsync<any>(
      'SELECT * FROM contas WHERE id = ?',
      [id]
    );

    if (!row) return null;

    return {
      id: row?.id ?? 0,
      nome: row?.nome ?? '',
      categoriaId: row?.categoriaId ?? 0,
      valorPadrao: row?.valorPadrao ?? 0,
      diaVencimento: row?.diaVencimento ?? 1,
      recorrencia: (row?.recorrencia ?? 'nenhuma') as 'nenhuma' | 'mensal' | 'anual',
      ehParcelada: Boolean(row?.ehParcelada),
      numeroParcelas: row?.numeroParcelas ?? undefined,
      parcelaAtual: row?.parcelaAtual ?? undefined,
      grupoParcelamentoId: row?.grupoParcelamentoId ?? undefined,
      mesInicio: row?.mesInicio ?? '',
      ativa: Boolean(row?.ativa),
      criadoEm: row?.criadoEm ?? '',
    };
  } catch (error) {
    console.error('❌ Erro ao buscar conta:', error);
    return null;
  }
}

/**
 * Cria uma nova conta
 */
export async function criar(dados: CriarConta): Promise<number> {
  const db = await getDatabase();
  try {
    const result = await db.runAsync(
      `INSERT INTO contas 
       (nome, categoriaId, valorPadrao, diaVencimento, recorrencia, 
        ehParcelada, numeroParcelas, parcelaAtual, grupoParcelamentoId, mesInicio, ativa) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        dados?.nome ?? '',
        dados?.categoriaId ?? 0,
        dados?.valorPadrao ?? 0,
        dados?.diaVencimento ?? 1,
        dados?.recorrencia ?? 'nenhuma',
        dados?.ehParcelada ? 1 : 0,
        dados?.numeroParcelas ?? null,
        dados?.parcelaAtual ?? null,
        dados?.grupoParcelamentoId ?? null,
        dados?.mesInicio ?? '',
        dados?.ativa ? 1 : 0,
      ]
    );

    const insertId = result?.lastInsertRowId ?? 0;
    console.log('✅ Conta criada com ID:', insertId);
    return insertId;
  } catch (error) {
    console.error('❌ Erro ao criar conta:', error);
    throw error;
  }
}

/**
 * Cria múltiplas contas parceladas
 * @param dados Dados base da conta (sem informações de parcelamento)
 * @param numeroParcelas Número total de parcelas
 * @returns Array com IDs das contas criadas
 */
export async function criarParcelada(
  dados: Omit<CriarConta, 'ehParcelada' | 'numeroParcelas' | 'parcelaAtual' | 'grupoParcelamentoId'>,
  numeroParcelas: number
): Promise<number[]> {
  const db = await getDatabase();
  const grupoId = uuidv4();
  const ids: number[] = [];

  try {
    const nomeBase = dados?.nome ?? 'Conta';
    const mesInicioBase = dados?.mesInicio ?? new Date().toISOString().substring(0, 7);

    for (let i = 1; i <= numeroParcelas; i++) {
      // Calcula o mês de cada parcela
      const [ano, mes] = mesInicioBase.split('-').map(Number);
      const dataInicio = new Date(ano, mes - 1 + (i - 1), 1);
      const mesAtual = dataInicio.toISOString().substring(0, 7);

      const nomeParcela = `${nomeBase} ${i}/${numeroParcelas}`;

      const result = await db.runAsync(
        `INSERT INTO contas 
         (nome, categoriaId, valorPadrao, diaVencimento, recorrencia, 
          ehParcelada, numeroParcelas, parcelaAtual, grupoParcelamentoId, mesInicio, ativa) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          nomeParcela,
          dados?.categoriaId ?? 0,
          dados?.valorPadrao ?? 0,
          dados?.diaVencimento ?? 1,
          'nenhuma', // Parcelas não são recorrentes
          1, // ehParcelada = true
          numeroParcelas,
          i, // parcelaAtual
          grupoId,
          mesAtual,
          dados?.ativa ? 1 : 0,
        ]
      );

      ids.push(result?.lastInsertRowId ?? 0);
    }

    console.log(`✅ ${numeroParcelas} parcelas criadas com grupo ID:`, grupoId);
    return ids;
  } catch (error) {
    console.error('❌ Erro ao criar contas parceladas:', error);
    throw error;
  }
}

/**
 * Atualiza uma conta existente
 */
export async function atualizar(
  id: number,
  dados: Partial<CriarConta>
): Promise<void> {
  const db = await getDatabase();
  try {
    const fields: string[] = [];
    const values: any[] = [];

    if (dados?.nome !== undefined) {
      fields.push('nome = ?');
      values.push(dados.nome);
    }
    if (dados?.categoriaId !== undefined) {
      fields.push('categoriaId = ?');
      values.push(dados.categoriaId);
    }
    if (dados?.valorPadrao !== undefined) {
      fields.push('valorPadrao = ?');
      values.push(dados.valorPadrao);
    }
    if (dados?.diaVencimento !== undefined) {
      fields.push('diaVencimento = ?');
      values.push(dados.diaVencimento);
    }
    if (dados?.recorrencia !== undefined) {
      fields.push('recorrencia = ?');
      values.push(dados.recorrencia);
    }
    if (dados?.ativa !== undefined) {
      fields.push('ativa = ?');
      values.push(dados.ativa ? 1 : 0);
    }

    if (fields.length === 0) return;

    values.push(id);
    await db.runAsync(
      `UPDATE contas SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    console.log('✅ Conta atualizada:', id);
  } catch (error) {
    console.error('❌ Erro ao atualizar conta:', error);
    throw error;
  }
}

/**
 * Deleta uma conta (soft delete - marca como inativa)
 */
export async function deletar(id: number): Promise<void> {
  const db = await getDatabase();
  try {
    await db.runAsync('UPDATE contas SET ativa = 0 WHERE id = ?', [id]);
    console.log('✅ Conta deletada (soft delete):', id);
  } catch (error) {
    console.error('❌ Erro ao deletar conta:', error);
    throw error;
  }
}
