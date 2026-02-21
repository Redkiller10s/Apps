/**
 * Hook para gerenciar categorias
 */

import { useState, useEffect, useCallback } from 'react';
import * as CategoriaModel from '../database/models/Categoria';
import { Categoria } from '../database/models/Categoria';

export function useCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const lista = await CategoriaModel.listarTodas();
      setCategorias(lista ?? []);
    } catch (error) {
      console.error('❌ Erro ao carregar categorias:', error);
      setErro('Erro ao carregar categorias');
      setCategorias([]);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const criar = useCallback(
    async (dados: Omit<Categoria, 'id'>) => {
      try {
        await CategoriaModel.criar(dados);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao criar categoria:', error);
        throw error;
      }
    },
    [carregar]
  );

  const atualizar = useCallback(
    async (id: number, dados: Partial<Omit<Categoria, 'id'>>) => {
      try {
        await CategoriaModel.atualizar(id, dados);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao atualizar categoria:', error);
        throw error;
      }
    },
    [carregar]
  );

  const deletar = useCallback(
    async (id: number) => {
      try {
        await CategoriaModel.deletar(id);
        await carregar();
      } catch (error) {
        console.error('❌ Erro ao deletar categoria:', error);
        throw error;
      }
    },
    [carregar]
  );

  return {
    categorias,
    carregando,
    erro,
    recarregar: carregar,
    criar,
    atualizar,
    deletar,
  };
}
