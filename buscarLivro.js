/*RF03 – Buscar livro
Criar a função buscarLivro(titulo).
Quando chamada, ela deverá procurar um livro pelo título e exibir no console:
Título (em letras maiúsculas)
Autor
Categoria
Quantidade de páginas
Disponibilidade*/

// Função responsável por buscar livros pelo título

import { dadosLivros } from './dadosLivros.js';

export function buscarLivro(titulo) {
  const livro = dadosLivros.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
  if (livro) {
      console.log(`Título: ${livro.titulo.toUpperCase()}`);
      console.log(`Autor: ${livro.autor}`);
      console.log(`Categoria: ${livro.categoria}`);
      console.log(`Páginas: ${livro.paginas}`);
      console.log(`Disponibilidade: ${livro.disponivel ? "Disponível" : "Emprestado"}`);
    } else {
    console.log("Livro não encontrado.");
  }
}
