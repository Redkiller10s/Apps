/**
 * Testes unitários para formatação de data
 */

import { formatarData, formatarMesAno, getMesAtual } from '../../utils/formatarData';

describe('formatarData', () => {
  test('deve formatar Date para DD/MM/YYYY', () => {
    const data = new Date('2026-03-10');
    expect(formatarData(data)).toMatch(/^\d{2}\/\d{2}\/2026$/);
  });

  test('deve formatar string ISO para DD/MM/YYYY', () => {
    expect(formatarData('2026-03-10')).toMatch(/^\d{2}\/\d{2}\/2026$/);
  });

  test('deve tratar datas inválidas', () => {
    expect(formatarData('data-invalida')).toBe('--/--/----');
    expect(formatarData(null as any)).toBe('--/--/----');
  });
});

describe('formatarMesAno', () => {
  test('deve formatar YYYY-MM para MM/YYYY', () => {
    expect(formatarMesAno('2026-03')).toBe('03/2026');
    expect(formatarMesAno('2026-12')).toBe('12/2026');
  });

  test('deve tratar formatos inválidos', () => {
    expect(formatarMesAno('invalido')).toBe('--/----');
    expect(formatarMesAno('')).toBe('--/----');
  });
});

describe('getMesAtual', () => {
  test('deve retornar mês atual no formato YYYY-MM', () => {
    const mes = getMesAtual();
    expect(mes).toMatch(/^\d{4}-\d{2}$/);
  });
});
