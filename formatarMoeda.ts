/**
 * Utilitário para formatar valores monetários em Real (BRL)
 */

/**
 * Formata um número para o formato de moeda brasileira
 * @param valor Valor numérico a ser formatado
 * @returns String formatada como 'R$ 150,00'
 */
export function formatarMoeda(valor: number): string {
  const valorSeguro = valor ?? 0;

  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valorSeguro);
}

/**
 * Converte uma string de moeda para número
 * @param moeda String no formato 'R$ 150,00' ou '150,00'
 * @returns Número decimal
 */
export function moedaParaNumero(moeda: string): number {
  const moedaSegura = moeda ?? '';

  // Remove símbolos e espaços
  const limpo = moedaSegura.replace(/[R$\s]/g, '');

  // Substitui vírgula por ponto
  const comPonto = limpo.replace(',', '.');

  // Remove pontos de milhar se houver
  const semMilhar = comPonto.replace(/\.(?=.*\.)/g, '');

  return parseFloat(semMilhar) || 0;
}
