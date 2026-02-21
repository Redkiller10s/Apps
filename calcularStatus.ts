/**
 * Utilitário para calcular o status de uma conta
 * Pendente, Atrasada ou Paga
 */

import { Conta } from '../database/models/Conta';
import { Pagamento } from '../database/models/Pagamento';

export type StatusConta = 'pendente' | 'atrasada' | 'paga';

/**
 * Calcula o status de uma conta para um mês de referência
 * @param conta Conta a ser verificada
 * @param pagamentos Lista de pagamentos da conta
 * @param mesReferencia Mês de referência no formato 'YYYY-MM'
 * @returns Status da conta
 */
export function calcularStatus(
  conta: Conta,
  pagamentos: Pagamento[],
  mesReferencia: string
): StatusConta {
  // Verifica se existe pagamento para o mês de referência
  const pagamentoDoMes = pagamentos?.find?.(
    (p) => p?.mesReferencia === mesReferencia
  );

  if (pagamentoDoMes) {
    return 'paga';
  }

  // Calcula a data de vencimento do mês
  const [ano, mes] = (mesReferencia ?? '').split('-').map(Number);
  const diaVencimento = conta?.diaVencimento ?? 1;

  // Ajusta o dia de vencimento se for maior que o último dia do mês
  const ultimoDiaDoMes = new Date(ano, mes, 0).getDate();
  const diaAjustado = Math.min(diaVencimento, ultimoDiaDoMes);

  const dataVencimento = new Date(ano, mes - 1, diaAjustado);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0); // Zera hora para comparação apenas de data

  // Se hoje é maior que o vencimento e não foi paga, está atrasada
  if (hoje > dataVencimento) {
    return 'atrasada';
  }

  // Caso contrário, está pendente
  return 'pendente';
}

/**
 * Retorna a cor associada ao status
 */
export function getCorStatus(status: StatusConta): string {
  switch (status) {
    case 'paga':
      return '#4CAF50'; // Verde
    case 'atrasada':
      return '#F44336'; // Vermelho
    case 'pendente':
      return '#FF9800'; // Laranja
    default:
      return '#999999'; // Cinza
  }
}

/**
 * Retorna o label em português do status
 */
export function getLabelStatus(status: StatusConta): string {
  switch (status) {
    case 'paga':
      return 'Paga';
    case 'atrasada':
      return 'Atrasada';
    case 'pendente':
      return 'Pendente';
    default:
      return 'Desconhecido';
  }
}
