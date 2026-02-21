/**
 * Hook para gerenciar lembretes
 * NOTA: Agendamento de notificações será implementado na Etapa 5
 */

import { useState, useEffect, useCallback } from 'react';
import * as LembreteModel from '../database/models/Lembrete';
import { Lembrete } from '../database/models/Lembrete';

export function useLembretes(contaId?: number) {
  const [lembretes, setLembretes] = useState<Lembrete[]>([]);
  const [carregando, setCarregando] = useState<boolean>(false);

  const listarPorConta = useCallback(async (id: number) => {
    try {
      setCarregando(true);
      const lista = await LembreteModel.listarPorConta(id);
      setLembretes(lista ?? []);
      return lista ?? [];
    } catch (error) {
      console.error('❌ Erro ao listar lembretes:', error);
      setLembretes([]);
      return [];
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    if (contaId) {
      listarPorConta(contaId);
    }
  }, [contaId, listarPorConta]);

  const criar = useCallback(
    async (dados: Omit<Lembrete, 'id'>) => {
      try {
        await LembreteModel.criar(dados);
        if (dados?.contaId) {
          await listarPorConta(dados.contaId);
        }
      } catch (error) {
        console.error('❌ Erro ao criar lembrete:', error);
        throw error;
      }
    },
    [listarPorConta]
  );

  const atualizar = useCallback(
    async (id: number, dados: Partial<Omit<Lembrete, 'id'>>) => {
      try {
        await LembreteModel.atualizar(id, dados);
        // Recarrega lembretes da conta se contaId estiver disponível
        if (contaId) {
          await listarPorConta(contaId);
        }
      } catch (error) {
        console.error('❌ Erro ao atualizar lembrete:', error);
        throw error;
      }
    },
    [contaId, listarPorConta]
  );

  const deletar = useCallback(
    async (id: number) => {
      try {
        await LembreteModel.deletar(id);
        if (contaId) {
          await listarPorConta(contaId);
        }
      } catch (error) {
        console.error('❌ Erro ao deletar lembrete:', error);
        throw error;
      }
    },
    [contaId, listarPorConta]
  );

  return {
    lembretes,
    carregando,
    criar,
    atualizar,
    deletar,
    listarPorConta,
  };
}
