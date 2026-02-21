/**
 * Categorias padrão pré-definidas para o app
 * Seed data inserido automaticamente no banco na primeira execução
 */

export interface CategoriaDefault {
  nome: string;
  icone: string; // Nome do ícone no @expo/vector-icons
  cor: string; // Hex color
  ehPadrao: boolean;
  ativa: boolean;
}

export const CATEGORIAS_PADRAO: CategoriaDefault[] = [
  {
    nome: 'Casa',
    icone: 'home',
    cor: '#FF9AA2',
    ehPadrao: true,
    ativa: true,
  },
  {
    nome: 'Saúde',
    icone: 'medical-bag',
    cor: '#B5EAD7',
    ehPadrao: true,
    ativa: true,
  },
  {
    nome: 'Cartão',
    icone: 'credit-card',
    cor: '#C7CEEA',
    ehPadrao: true,
    ativa: true,
  },
  {
    nome: 'Lazer',
    icone: 'beach',
    cor: '#FFDAC1',
    ehPadrao: true,
    ativa: true,
  },
  {
    nome: 'Transporte',
    icone: 'car',
    cor: '#E2F0CB',
    ehPadrao: true,
    ativa: true,
  },
  {
    nome: 'Educação',
    icone: 'school',
    cor: '#FFB7B2',
    ehPadrao: true,
    ativa: true,
  },
  {
    nome: 'Outros',
    icone: 'dots-horizontal',
    cor: '#D4A5A5',
    ehPadrao: true,
    ativa: true,
  },
];
