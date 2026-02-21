/**
 * Hook para gerenciar configurações de tema
 */

import { useState, useEffect, useCallback } from 'react';
import { getDatabase } from '../database/db';

interface Configuracoes {
  id: number;
  temaAtivo: string;
  corDestaque: string;
  tamanhoFonte: 'pequeno' | 'medio' | 'grande';
}

export function useTema() {
  const [tema, setTema] = useState<string>('lavanda');
  const [corDestaque, setCorDestaque] = useState<string>('#E9D5FF');
  const [tamanhoFonte, setTamanhoFonte] = useState<'pequeno' | 'medio' | 'grande'>('medio');
  const [carregando, setCarregando] = useState<boolean>(true);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      const db = await getDatabase();
      const config = await db.getFirstAsync<Configuracoes>(
        'SELECT * FROM configuracoes WHERE id = 1'
      );

      if (config) {
        setTema(config?.temaAtivo ?? 'lavanda');
        setCorDestaque(config?.corDestaque ?? '#E9D5FF');
        setTamanhoFonte((config?.tamanhoFonte ?? 'medio') as 'pequeno' | 'medio' | 'grande');
      }
    } catch (error) {
      console.error('❌ Erro ao carregar configurações:', error);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const atualizarTema = useCallback(async (novoTema: string) => {
    try {
      const db = await getDatabase();
      await db.runAsync(
        'UPDATE configuracoes SET temaAtivo = ? WHERE id = 1',
        [novoTema]
      );
      setTema(novoTema);
      console.log('✅ Tema atualizado:', novoTema);
    } catch (error) {
      console.error('❌ Erro ao atualizar tema:', error);
      throw error;
    }
  }, []);

  const atualizarCorDestaque = useCallback(async (novaCor: string) => {
    try {
      const db = await getDatabase();
      await db.runAsync(
        'UPDATE configuracoes SET corDestaque = ? WHERE id = 1',
        [novaCor]
      );
      setCorDestaque(novaCor);
      console.log('✅ Cor de destaque atualizada:', novaCor);
    } catch (error) {
      console.error('❌ Erro ao atualizar cor de destaque:', error);
      throw error;
    }
  }, []);

  const atualizarTamanhoFonte = useCallback(
    async (novoTamanho: 'pequeno' | 'medio' | 'grande') => {
      try {
        const db = await getDatabase();
        await db.runAsync(
          'UPDATE configuracoes SET tamanhoFonte = ? WHERE id = 1',
          [novoTamanho]
        );
        setTamanhoFonte(novoTamanho);
        console.log('✅ Tamanho de fonte atualizado:', novoTamanho);
      } catch (error) {
        console.error('❌ Erro ao atualizar tamanho de fonte:', error);
        throw error;
      }
    },
    []
  );

  return {
    tema,
    corDestaque,
    tamanhoFonte,
    carregando,
    atualizarTema,
    atualizarCorDestaque,
    atualizarTamanhoFonte,
  };
}
