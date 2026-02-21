/**
 * Utilitário para gerar dados de contas parceladas
 */

import { Conta } from '../database/models/Conta';
import { v4 as uuidv4 } from 'uuid';

type ContaSemId = Omit<Conta, 'id' | 'criadoEm'>;

/**
 * Gera array de contas parceladas a partir de dados base
 * @param dadosBase Dados base da conta (sem informações de parcelamento)
 * @param numeroParcelas Número total de parcelas
 * @returns Array com objetos de conta para serem inseridos no banco
 */
export function gerarParcelamento(
  dadosBase: Partial<ContaSemId>,
  numeroParcelas: number
): ContaSemId[] {
  const grupoId = uuidv4();
  const parcelas: ContaSemId[] = [];

  const nomeBase = dadosBase?.nome ?? 'Conta';
  const mesInicioBase =
    dadosBase?.mesInicio ??
    new Date().toISOString().substring(0, 7);

  for (let i = 1; i <= numeroParcelas; i++) {
    // Calcula o mês de cada parcela
    const [ano, mes] = mesInicioBase.split('-').map(Number);
    const dataInicio = new Date(ano, mes - 1 + (i - 1), 1);
    const mesAtual = dataInicio.toISOString().substring(0, 7);

    const nomeParcela = `${nomeBase} ${i}/${numeroParcelas}`;

    parcelas.push({
      nome: nomeParcela,
      categoriaId: dadosBase?.categoriaId ?? 0,
      valorPadrao: dadosBase?.valorPadrao ?? 0,
      diaVencimento: dadosBase?.diaVencimento ?? 1,
      recorrencia: 'nenhuma', // Parcelas não são recorrentes
      ehParcelada: true,
      numeroParcelas: numeroParcelas,
      parcelaAtual: i,
      grupoParcelamentoId: grupoId,
      mesInicio: mesAtual,
      ativa: dadosBase?.ativa ?? true,
    });
  }

  return parcelas;
}

/**
 * Calcula o valor total de um parcelamento
 */
export function calcularValorTotal(
  valorParcela: number,
  numeroParcelas: number
): number {
  return (valorParcela ?? 0) * (numeroParcelas ?? 0);
}

/**
 * Verifica se uma conta faz parte de um grupo de parcelamento
 */
export function ehContaParcelada(conta: Conta): boolean {
  return Boolean(conta?.ehParcelada && conta?.grupoParcelamentoId);
}
