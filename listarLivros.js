/*RF02 – Listar livros
Criar a função listarLivros().
Quando o usuário selecionar essa opção, o sistema deverá percorrer o array de livros e exibir:
Título (em letras maiúsculas)
Autor
Categoria
Quantidade de páginas
Disponibilidade*/

import { dadosLivros } from './dadosLivros.js';

export function listarLivros() {
    console.log("--- LISTA DE LIVROS ---");
    dadosLivros.forEach(livro => {
        console.log(`Título: ${livro.titulo.toUpperCase()}`);
        console.log(`Autor: ${livro.autor}`);
        console.log(`Categoria: ${livro.categoria}`);
        console.log(`Páginas: ${livro.paginas}`);
        console.log(`Disponibilidade: ${livro.disponivel ? "Disponível" : "Emprestado"}`);
        console.log("----------------------");
    });
}