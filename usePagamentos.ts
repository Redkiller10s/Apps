/**
 * Hook para gerenciar pagamentos de contas
 */

import { useCallback } from 'react';
import * as PagamentoModel from '../database/models/Pagamento';
import { getDataAtual } from '../utils/formatarData';

export function usePagamentos() {
  const marcarComoPaga = useCallback(
    async (
      contaId: number,
      mesReferencia: string,
      valorPago: number,
      dataPagamento?: string
    ) => {
      try {
        const data = dataPagamento ?? getDataAtual();
        await PagamentoModel.criar({
          contaId,
          mesReferencia,
          dataPagamento: data,
          valorPago,
        });
        console.log('✅ Conta marcada como paga');
      } catch (error) {
        console.error('❌ Erro ao marcar conta como paga:', error);
        throw error;
      }
    },
    []
  );

  const desmarcarPaga = useCallback(
    async (contaId: number, mesReferencia: string) => {
      try {
        await PagamentoModel.deletarPorContaEMes(contaId, mesReferencia);
        console.log('✅ Pagamento removido');
      } catch (error) {
        console.error('❌ Erro ao desmarcar pagamento:', error);
        throw error;
      }
    },
    []
  );

  const buscarPagamento = useCallback(
    async (contaId: number, mesReferencia: string) => {
      try {
        return await PagamentoModel.buscarPorContaEMes(contaId, mesReferencia);
      } catch (error) {
        console.error('❌ Erro ao buscar pagamento:', error);
        return null;
      }
    },
    []
  );

  const listarPorConta = useCallback(async (contaId: number) => {
    try {
      return await PagamentoModel.listarPorConta(contaId);
    } catch (error) {
      console.error('❌ Erro ao listar pagamentos:', error);
      return [];
    }
  }, []);

  return {
    marcarComoPaga,
    desmarcarPaga,
    buscarPagamento,
    listarPorConta,
  };
}
