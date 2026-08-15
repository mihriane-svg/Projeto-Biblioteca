/*Criar um menu com as seguintes opções:
=== Biblioteca ===
1 - Listar livros
2 - Buscar livro
3 - Listar livros disponíveis
4 - Cadastrar livro
5 - Realizar empréstimo
6 - Realizar devolução
7 - Exibir estatísticas
0 - Sair

O usuário deverá informar um número e o sistema executará a operação correspondente.

O menu deverá continuar sendo exibido até que o usuário escolha a opção 0 (Sair).*/

import promptSync from 'prompt-sync';
import { listaDisponivel } from './listarDisponiveis.js';
//listaDisponivel importa dadosLivro internamente
//cadastraLivro/dadosLivro usam classe Livro p/ criar novos
import { cadastraLivros } from './cadastrarLivro.js';
import { realizarEmprestimo } from './realizarEmprestimo.js';
import { listarLivros } from './listarLivros.js';
import { buscarLivro } from './buscarLivro.js';
import { exibirEstatisticas } from './exibirEstatisticas.js';
import { realizarDevolucao } from './realizarDevolucao.js';

const prompt = promptSync();


function mostrarMenu(){
    console.log("==============================");
    console.log("         BIBLIOTECA    ");
    console.log("==============================");
    console.log("1 - Listar livros");
    console.log("2 - Buscar livro");
    console.log("3 - Listar livros disponíveis");
    console.log("4 - Cadastrar livro");
    console.log("5 - Realizar empréstimo");
    console.log("6 - Realizar devolução");
    console.log("7 - Exibir estatísticas");
    console.log("0 - Sair");
    console.log("==============================");
}

function executarOpcao(opcao){

  switch(opcao) {
      case '1':
        listarLivros();
        break;
      case '2':{
        let titulo = prompt("Digite o título do livro: ");
        buscarLivro(titulo);
        break;
      }
      case '3':
        listaDisponivel();
        break;
      case '4': {
        let titulo = prompt("Digite o título do livro: ");
        let autor = prompt("Digite o autor: ");
        let categoria = prompt("Digite a categoria: ");
        let paginas = prompt("Digite a quantidade de páginas: ");
        cadastraLivros(titulo, autor, categoria, paginas);
        break;
      }
      case '5':
        let titulo = prompt("Digite o título do livro: "); // solicita ao usuário qual livro deseja emprestar
        realizarEmprestimo(titulo);
        break;
      case '6': {
        let titulo = prompt("Digite o título do livro: ");
        realizarDevolucao(titulo);
        break;
      }
      case '7':
        exibirEstatisticas();
        break;
      case '0':
        console.log('Sair');
        break;
   
      default:
        console.log('Opção inválida')
    }
}

function retornaMenu(){
    let opcao = '';
    while(opcao !== '0'){
        mostrarMenu();
        opcao = prompt("Digite uma opção: ");
        executarOpcao(opcao);
    }
}   
retornaMenu();