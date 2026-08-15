import { dadosLivros } from './dadosLivros.js';

export function realizarDevolucao(titulo) {
  const livro = dadosLivros.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
  if (livro) {
    if (!livro.disponivel) {
      livro.disponivel = true;
      console.log(`Livro "${titulo}" devolvido com sucesso!`);
    } else {
      console.log(`O livro "${titulo}" já está disponível.`);
    }
  } else {
    console.log("Livro não encontrado.");
  }
}