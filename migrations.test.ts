/**
 * Testes unitários para migrations do banco de dados
 */

import { runMigrations } from '../../database/migrations';
import { getDatabase, closeDatabase } from '../../database/db';
import * as CategoriaModel from '../../database/models/Categoria';

describe('Database Migrations', () => {
  beforeAll(async () => {
    // Executa migrations antes de todos os testes
    await runMigrations();
  });

  afterAll(async () => {
    // Fecha banco após todos os testes
    await closeDatabase();
  });

  test('deve criar banco de dados com sucesso', async () => {
    const db = await getDatabase();
    expect(db).toBeDefined();
  });

  test('deve inserir 7 categorias padrão', async () => {
    const categorias = await CategoriaModel.listarTodas();
    expect(categorias).toHaveLength(7);
  });

  test('categorias padrão devem ter nomes corretos', async () => {
    const categorias = await CategoriaModel.listarTodas();
    const nomes = categorias?.map?.((c) => c?.nome) ?? [];

    expect(nomes).toContain('Casa');
    expect(nomes).toContain('Saúde');
    expect(nomes).toContain('Cartão');
    expect(nomes).toContain('Lazer');
    expect(nomes).toContain('Transporte');
    expect(nomes).toContain('Educação');
    expect(nomes).toContain('Outros');
  });

  test('categorias padrão devem estar marcadas como padrão', async () => {
    const categorias = await CategoriaModel.listarTodas();
    categorias?.forEach?.((cat) => {
      expect(cat?.ehPadrao).toBe(true);
      expect(cat?.ativa).toBe(true);
    });
  });

  test('categorias devem ter ícones e cores definidas', async () => {
    const categorias = await CategoriaModel.listarTodas();
    categorias?.forEach?.((cat) => {
      expect(cat?.icone).toBeTruthy();
      expect(cat?.cor).toMatch(/^#[0-9A-F]{6}$/i);
    });
  });
});
