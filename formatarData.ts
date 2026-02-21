/**
 * Utilitário para formatar datas no padrão brasileiro
 */

/**
 * Formata uma data para o formato brasileiro 'DD/MM/YYYY'
 * @param data Data como Date ou string ISO
 * @returns String formatada como '10/03/2026'
 */
export function formatarData(data: Date | string): string {
  try {
    const dataObj = typeof data === 'string' ? new Date(data) : data;

    if (!dataObj || isNaN(dataObj.getTime())) {
      return '--/--/----';
    }

    const dia = String(dataObj.getDate()).padStart(2, '0');
    const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
    const ano = dataObj.getFullYear();

    return `${dia}/${mes}/${ano}`;
  } catch (error) {
    console.error('❌ Erro ao formatar data:', error);
    return '--/--/----';
  }
}

/**
 * Formata uma data curta 'DD/MM'
 */
export function formatarDataCurta(data: Date | string): string {
  try {
    const dataObj = typeof data === 'string' ? new Date(data) : data;

    if (!dataObj || isNaN(dataObj.getTime())) {
      return '--/--';
    }

    const dia = String(dataObj.getDate()).padStart(2, '0');
    const mes = String(dataObj.getMonth() + 1).padStart(2, '0');

    return `${dia}/${mes}`;
  } catch (error) {
    console.error('❌ Erro ao formatar data curta:', error);
    return '--/--';
  }
}

/**
 * Formata um mês/ano 'MM/YYYY' a partir de 'YYYY-MM'
 */
export function formatarMesAno(mesReferencia: string): string {
  try {
    const [ano, mes] = (mesReferencia ?? '').split('-');
    if (!ano || !mes) return '--/----';

    return `${mes}/${ano}`;
  } catch (error) {
    console.error('❌ Erro ao formatar mês/ano:', error);
    return '--/----';
  }
}

/**
 * Obtém o mês atual no formato 'YYYY-MM'
 */
export function getMesAtual(): string {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  return `${ano}-${mes}`;
}

/**
 * Obtém a data atual no formato 'YYYY-MM-DD'
 */
export function getDataAtual(): string {
  const hoje = new Date();
  return hoje.toISOString().substring(0, 10);
}
