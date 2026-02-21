/**
 * Hook para gerenciar contas
 */

import { useState, useEffect, useCallback } from 'react';
import * as ContaModel from '../database/models/Conta';
import { Conta } from '../database/models/Conta';

export function useContas() {
  const [contas, setContas] = useState<Conta[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const lista = await ContaModel.listarTodas();
      setContas(lista ?? []);
    } catch (error) {
      console.error('❌ Erro ao carregar contas:', error);
      setErro('Erro ao carregar contas');
      setContas([]);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const criar = useCallback(
    async (dados: Omit<Conta, 'id' | 'criadoEm'>) => {
      try {
        await ContaModel.criar(dados);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao criar conta:', error);
        throw error;
      }
    },
    [carregar]
  );

  const criarParcelada = useCallback(
    async (
      dados: Omit<
        Conta,
        | 'id'
        | 'criadoEm'
        | 'ehParcelada'
        | 'numeroParcelas'
        | 'parcelaAtual'
        | 'grupoParcelamentoId'
      >,
      numeroParcelas: number
    ) => {
      try {
        await ContaModel.criarParcelada(dados, numeroParcelas);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao criar conta parcelada:', error);
        throw error;
      }
    },
    [carregar]
  );

  const atualizar = useCallback(
    async (id: number, dados: Partial<Omit<Conta, 'id' | 'criadoEm'>>) => {
      try {
        await ContaModel.atualizar(id, dados);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao atualizar conta:', error);
        throw error;
      }
    },
    [carregar]
  );

  const deletar = useCallback(
    async (id: number) => {
      try {
        await ContaModel.deletar(id);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao deletar conta:', error);
        throw error;
      }
    },
    [carregar]
  );

  const filtrarPorMes = useCallback(
    (mesReferencia: string) => {
      return (contas ?? []).filter?.((conta) => {
        const [ano, mes] = (mesReferencia ?? '').split('-');
        const [anoInicio, mesInicio] = (conta?.mesInicio ?? '').split('-');

        // Para contas recorrentes mensais, sempre mostrar
        if (conta?.recorrencia === 'mensal') return true;

        // Para contas recorrentes anuais, verificar se o mês coincide
        if (conta?.recorrencia === 'anual') {
          return mesInicio === mes;
        }

        // Para contas não recorrentes, verificar se o mês de início é igual
        return conta?.mesInicio === mesReferencia;
      }) ?? [];
    },
    [contas]
  );

  const filtrarPorStatus = useCallback(
    (status: string) => {
      // Esta função requer lógica de pagamentos para funcionar completamente
      // Por enquanto, apenas retorna todas as contas
      return contas ?? [];
    },
    [contas]
  );

  const filtrarPorCategoria = useCallback(
    (categoriaId: number) => {
      return (contas ?? []).filter?.(
        (conta) => conta?.categoriaId === categoriaId
      ) ?? [];
    },
    [contas]
  );

  return {
    contas,
    carregando,
    erro,
    recarregar: carregar,
    criar,
    criarParcelada,
    atualizar,
    deletar,
    filtrarPorMes,
    filtrarPorStatus,
    filtrarPorCategoria,
  };
}
