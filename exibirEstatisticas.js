import { dadosLivros } from './dadosLivros.js';

export function exibirEstatisticas() {
  const total = dadosLivros.length;
  const disponiveis = dadosLivros.filter(livro => livro.disponivel).length;
  const indisponiveis = total - disponiveis;
  const totalPaginas = dadosLivros.reduce((soma, livro) => soma + Number(livro.paginas || 0), 0);
  const mediaPaginas = total === 0 ? 0 : totalPaginas / total;

  console.log('--- ESTATÍSTICAS DA BIBLIOTECA ---');
  console.log(`Total de livros cadastrados: ${total}`);
  console.log(`Quantidade de livros disponíveis: ${disponiveis}`);
  console.log(`Quantidade de livros indisponíveis: ${indisponiveis}`);
  console.log(`Total de páginas considerando todos os livros: ${totalPaginas}`);
  console.log(`Média de páginas por livro: ${mediaPaginas.toFixed(2)}`);
}
