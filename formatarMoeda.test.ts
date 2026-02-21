/**
 * Testes unitários para formatação de moeda
 */

import { formatarMoeda, moedaParaNumero } from '../../utils/formatarMoeda';

describe('formatarMoeda', () => {
  test('deve formatar número como moeda brasileira', () => {
    expect(formatarMoeda(150)).toBe('R$\u00a0150,00');
    expect(formatarMoeda(1500.5)).toBe('R$\u00a01.500,50');
    expect(formatarMoeda(0)).toBe('R$\u00a00,00');
  });

  test('deve tratar valores negativos', () => {
    expect(formatarMoeda(-100)).toBe('-R$\u00a0100,00');
  });

  test('deve tratar valores undefined/null como zero', () => {
    expect(formatarMoeda(undefined as any)).toBe('R$\u00a00,00');
    expect(formatarMoeda(null as any)).toBe('R$\u00a00,00');
  });
});

describe('moedaParaNumero', () => {
  test('deve converter string de moeda para número', () => {
    expect(moedaParaNumero('R$ 150,00')).toBe(150);
    expect(moedaParaNumero('R$ 1.500,50')).toBe(1500.5);
    expect(moedaParaNumero('150,00')).toBe(150);
  });

  test('deve tratar strings vazias como zero', () => {
    expect(moedaParaNumero('')).toBe(0);
    expect(moedaParaNumero(undefined as any)).toBe(0);
  });
});
